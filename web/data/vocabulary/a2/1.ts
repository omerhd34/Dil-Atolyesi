import type { VocabularyCategory } from "@/data/vocabulary/types";

export const vocabularyCategory1: VocabularyCategory = {
  id: "1",
  title: "Ana Fiiller",
  wordClass: "verbs",
  words: [
    {
      id: "1-1",
      en: "add",
      tr: "eklemek, ilave etmek, toplamak",
      verbType: "Main Verb",
      pronunciation: "ed",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "eklemek" },
        { partOfSpeech: "fiil", tr: "ilave etmek" },
        { partOfSpeech: "fiil", tr: "toplamak" },
      ],
      examples: [
        {
          en: "I add a little sugar to my tea.",
          tr: "Çayıma biraz şeker eklerim.",
        },
        {
          en: "Ayşe should add every day.",
          tr: "Ayşe her gün eklemek için hazır olmalı.",
        },
        {
          en: "His dad likes to add tonight.",
          tr: "Babası bu gece eklemek seviyor.",
        },
        {
          en: "We should add at work.",
          tr: "Biz işte eklemek için hazır olmalı.",
        },
        {
          en: "My sister likes to add in the room.",
          tr: "Kız kardeşim odada eklemek seviyor.",
        },
      ],
    },
    {
      id: "1-2",
      en: "agree",
      tr: "hemfikir olmak, aynı fikirde olmak, katılmak",
      verbType: "Main Verb",
      pronunciation: "ıgrii",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "hemfikir olmak" },
        { partOfSpeech: "fiil", tr: "aynı fikirde olmak" },
        { partOfSpeech: "fiil", tr: "katılmak" },
      ],
      examples: [
        {
          en: "We agree on the plan for the trip.",
          tr: "Gezi planı konusunda aynı fikirdeyiz.",
        },
        {
          en: "Please agree this week.",
          tr: "Lütfen bu hafta hemfikir olmak için çaba göster.",
        },
        {
          en: "Does he want to agree at home?",
          tr: "O evde hemfikir olmak ister mi?",
        },
        {
          en: "Please agree with friends.",
          tr: "Lütfen arkadaşlarla hemfikir olmak için çaba göster.",
        },
        {
          en: "Does the girl want to agree in the evening?",
          tr: "Kız akşam hemfikir olmak ister mi?",
        },
      ],
    },
    {
      id: "1-3",
      en: "arrive",
      tr: "varmak, ulaşmak",
      verbType: "Main Verb",
      pronunciation: "ırayv",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "varmak" },
        { partOfSpeech: "fiil", tr: "ulaşmak" },
      ],
      examples: [
        {
          en: "The bus arrives at the stop at nine.",
          tr: "Otobüs saat dokuzda durağa varır.",
        },
        {
          en: "My sister needs to arrive this week.",
          tr: "Kız kardeşim bu hafta varmak zorunda.",
        },
        {
          en: "Ayşe wants to arrive at home.",
          tr: "Ayşe evde varmak istiyor.",
        },
        {
          en: "His dad needs to arrive with friends.",
          tr: "Babası arkadaşlarla varmak zorunda.",
        },
        {
          en: "We want to arrive in the evening.",
          tr: "Biz akşam varmak istiyoruz.",
        },
      ],
    },
    {
      id: "1-4",
      en: "bake",
      tr: "fırında pişirmek",
      verbType: "Main Verb",
      pronunciation: "beyk",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "fırında pişirmek" },
      ],
      examples: [
        {
          en: "We bake cookies on Sunday.",
          tr: "Pazar günü kurabiye pişiriyoruz.",
        },
        {
          en: "Please bake this week.",
          tr: "Lütfen bu hafta fırında pişirmek için çaba göster.",
        },
        {
          en: "Does my friend want to bake at home?",
          tr: "Arkadaşım evde fırında pişirmek ister mi?",
        },
        {
          en: "Please bake with friends.",
          tr: "Lütfen arkadaşlarla fırında pişirmek için çaba göster.",
        },
        {
          en: "Does the student want to bake in the evening?",
          tr: "Öğrenci akşam fırında pişirmek ister mi?",
        },
      ],
    },
    {
      id: "1-5",
      en: "believe",
      tr: "inanmak",
      verbType: "Main Verb",
      pronunciation: "biliiv",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "inanmak" },
      ],
      examples: [
        {
          en: "I believe my good friend.",
          tr: "İyi arkadaşıma inanırım.",
        },
        {
          en: "Tom needs to believe this week.",
          tr: "Tom bu hafta inanmak zorunda.",
        },
        {
          en: "The girl wants to believe at home.",
          tr: "Kız evde inanmak istiyor.",
        },
        {
          en: "Kids need to believe with friends.",
          tr: "Çocuklar arkadaşlarla inanmak zorunda.",
        },
        {
          en: "He wants to believe in the evening.",
          tr: "O akşam inanmak istiyor.",
        },
      ],
    },
    {
      id: "1-6",
      en: "borrow",
      tr: "ödünç almak",
      verbType: "Main Verb",
      pronunciation: "borov",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "ödünç almak" },
      ],
      examples: [
        {
          en: "I borrow a pen from my classmate.",
          tr: "Sınıf arkadaşımdan bir kalem ödünç alırım.",
        },
        {
          en: "We need to borrow this carefully before the deadline.",
          tr: "Son teslim tarihinden önce bunu dikkatlice ödünç almak gerekiyor.",
        },
        {
          en: "Do you usually borrow in similar situations?",
          tr: "Benzer durumlarda genellikle ödünç almak ister misin?",
        },
        {
          en: "She always tries to borrow at the right moment.",
          tr: "Doğru zamanda ödünç almak için her zaman çaba gösterir.",
        },
        {
          en: "It is important to borrow clearly when working in a team.",
          tr: "Bir takımda çalışırken açıkça ödünç almak önemlidir.",
        },
      ],
    },
    {
      id: "1-7",
      en: "bother",
      tr: "rahatsız etmek",
      verbType: "Main Verb",
      pronunciation: "bodır",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "rahatsız etmek" },
      ],
      examples: [
        {
          en: "Noise bothers neighbors late at night.",
          tr: "Gürültü gece geç saatlerde komşuları rahatsız eder.",
        },
        {
          en: "We need to bother this carefully before the deadline.",
          tr: "Son teslim tarihinden önce bunu dikkatlice rahatsız etmek gerekiyor.",
        },
        {
          en: "Do you usually bother in similar situations?",
          tr: "Benzer durumlarda genellikle rahatsız etmek ister misin?",
        },
        {
          en: "She always tries to bother at the right moment.",
          tr: "Doğru zamanda rahatsız etmek için her zaman çaba gösterir.",
        },
        {
          en: "It is important to bother clearly when working in a team.",
          tr: "Bir takımda çalışırken açıkça rahatsız etmek önemlidir.",
        },
      ],
    },
    {
      id: "1-8",
      en: "break",
      tr: "kırmak, bozmak",
      verbType: "Main Verb",
      pronunciation: "breyk",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "kırmak" },
        { partOfSpeech: "fiil", tr: "bozmak" },
      ],
      examples: [
        {
          en: "He breaks the pencil by mistake.",
          tr: "Kalemi yanlışlıkla kırar.",
        },
        {
          en: "Sara wants to break every day.",
          tr: "Sara her gün kırmak istiyor.",
        },
        {
          en: "The teacher needs to break tonight.",
          tr: "Öğretmen bu gece kırmak zorunda.",
        },
        {
          en: "I want to break at work.",
          tr: "Ben işte kırmak istiyorum.",
        },
        {
          en: "She needs to break in the room.",
          tr: "O odada kırmak zorunda.",
        },
      ],
    },
    {
      id: "1-9",
      en: "bring",
      tr: "getirmek",
      verbType: "Main Verb",
      pronunciation: "bring",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "getirmek" },
      ],
      examples: [
        {
          en: "They bring homemade cake to the office.",
          tr: "Ofise ev yapımı kek getirirler.",
        },
        {
          en: "His dad likes to bring this week.",
          tr: "Babası bu hafta getirmek seviyor.",
        },
        {
          en: "We should bring at home.",
          tr: "Biz evde getirmek için hazır olmalı.",
        },
        {
          en: "My sister likes to bring with friends.",
          tr: "Kız kardeşim arkadaşlarla getirmek seviyor.",
        },
        {
          en: "Ayşe should bring in the evening.",
          tr: "Ayşe akşam getirmek için hazır olmalı.",
        },
      ],
    },
    {
      id: "1-10",
      en: "brush",
      tr: "fırçalamak",
      verbType: "Main Verb",
      pronunciation: "braş",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "fırçalamak" },
      ],
      examples: [
        {
          en: "I brush my teeth twice a day.",
          tr: "Dişlerimi günde iki kez fırçalarım.",
        },
        {
          en: "Does he want to brush every day?",
          tr: "O her gün fırçalamak ister mi?",
        },
        {
          en: "Please brush tonight.",
          tr: "Lütfen bu gece fırçalamak için çaba göster.",
        },
        {
          en: "Does the girl want to brush at work?",
          tr: "Kız işte fırçalamak ister mi?",
        },
        {
          en: "Please brush in the room.",
          tr: "Lütfen odada fırçalamak için çaba göster.",
        },
      ],
    },
    {
      id: "1-11",
      en: "build",
      tr: "inşa etmek, kurmak",
      verbType: "Main Verb",
      pronunciation: "bild",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "inşa etmek" },
        { partOfSpeech: "fiil", tr: "kurmak" },
      ],
      examples: [
        {
          en: "Workers build a new bridge over the river.",
          tr: "İşçiler nehrin üzerine yeni bir köprü inşa ediyor.",
        },
        {
          en: "Ali needs to build this week.",
          tr: "Ali bu hafta inşa etmek zorunda.",
        },
        {
          en: "The student wants to build at home.",
          tr: "Öğrenci evde inşa etmek istiyor.",
        },
        {
          en: "You need to build with friends.",
          tr: "Sen arkadaşlarla inşa etmek zorunda.",
        },
        {
          en: "My friend wants to build in the evening.",
          tr: "Arkadaşım akşam inşa etmek istiyor.",
        },
      ],
    },
    {
      id: "1-12",
      en: "call",
      tr: "aramak, çağırmak, telefon etmek",
      verbType: "Main Verb",
      pronunciation: "kool",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "aramak" },
        { partOfSpeech: "fiil", tr: "çağırmak" },
        { partOfSpeech: "fiil", tr: "telefon etmek" },
      ],
      examples: [
        {
          en: "I call my mother every evening.",
          tr: "Her akşam annemi ararım.",
        },
        {
          en: "Please call this week.",
          tr: "Lütfen bu hafta aramak için çaba göster.",
        },
        {
          en: "Does Sara want to call at home?",
          tr: "Sara evde aramak ister mi?",
        },
        {
          en: "Please call with friends.",
          tr: "Lütfen arkadaşlarla aramak için çaba göster.",
        },
        {
          en: "Do I want to call in the evening?",
          tr: "Ben akşam aramak ister miyim?",
        },
      ],
    },
    {
      id: "1-13",
      en: "camp",
      tr: "kamp yapmak",
      verbType: "Main Verb",
      pronunciation: "kemp",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "kamp yapmak" },
      ],
      examples: [
        {
          en: "We camp in the forest every summer.",
          tr: "Her yaz ormanda kamp yaparız.",
        },
        {
          en: "They camped near the lake last week.",
          tr: "Geçen hafta göl kenarında kamp yaptılar.",
        },
        {
          en: "Let's camp under the stars tonight.",
          tr: "Bu gece yıldızların altında kamp yapalım.",
        },
        {
          en: "He loves to camp with friends.",
          tr: "Arkadaşlarıyla kamp yapmayı çok sever.",
        },
        {
          en: "Families camp here on weekends.",
          tr: "Aileler hafta sonları burada kamp yapar.",
        },
      ],
    },
    {
      id: "1-14",
      en: "chat",
      tr: "sohbet etmek",
      verbType: "Main Verb",
      pronunciation: "çet",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "sohbet etmek" },
      ],
      examples: [
        {
          en: "We chat online every evening.",
          tr: "Her akşam çevrim içi sohbet ederiz.",
        },
        {
          en: "She loves to chat with her friends.",
          tr: "Arkadaşlarıyla sohbet etmeyi çok sever.",
        },
        {
          en: "They chatted for an hour at the cafe.",
          tr: "Kafede bir saat sohbet ettiler.",
        },
        {
          en: "Let's chat after the meeting.",
          tr: "Toplantıdan sonra sohbet edelim.",
        },
        {
          en: "He is chatting with his brother.",
          tr: "Kardeşiyle sohbet ediyor.",
        },
      ],
    },
    {
      id: "1-15",
      en: "click",
      tr: "tıklamak, basmak, kliklemek",
      verbType: "Main Verb",
      pronunciation: "klik",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "tıklamak" },
        { partOfSpeech: "fiil", tr: "basmak" },
        { partOfSpeech: "fiil", tr: "kliklemek" },
      ],
      examples: [
        {
          en: "Please click the blue button.",
          tr: "Lütfen mavi düğmeye tıkla.",
        },
        {
          en: "I click the link on my phone.",
          tr: "Telefonumda bağlantıya tıklarım.",
        },
        {
          en: "She clicks the icon to open the app.",
          tr: "Uygulamayı açmak için simgeye tıklar.",
        },
        {
          en: "Do you click here to start?",
          tr: "Başlamak için buraya mı tıklarsın?",
        },
        {
          en: "We click on the photo to see it.",
          tr: "Görmek için fotoğrafa tıklarız.",
        },
      ],
    },
    {
      id: "1-16",
      en: "climb",
      tr: "tırmanmak",
      verbType: "Main Verb",
      pronunciation: "klaym",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "tırmanmak" },
      ],
      examples: [
        {
          en: "They climb the stairs to the roof.",
          tr: "Çatıya çıkan merdivenlere tırmanıyorlar.",
        },
        {
          en: "You like to climb this week.",
          tr: "Sen bu hafta tırmanmak seversin.",
        },
        {
          en: "My friend should climb at home.",
          tr: "Arkadaşım evde tırmanmak için hazır olmalı.",
        },
        {
          en: "Ali likes to climb with friends.",
          tr: "Ali arkadaşlarla tırmanmak seviyor.",
        },
        {
          en: "The student should climb in the evening.",
          tr: "Öğrenci akşam tırmanmak için hazır olmalı.",
        },
      ],
    },
    {
      id: "1-17",
      en: "collect",
      tr: "toplamak, biriktirmek",
      verbType: "Main Verb",
      pronunciation: "kılekt",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "toplamak" },
        { partOfSpeech: "fiil", tr: "biriktirmek" },
      ],
      examples: [
        {
          en: "He collects old coins from different countries.",
          tr: "Farklı ülkelerden eski paralar biriktirir.",
        },
        {
          en: "We need to collect this carefully before the deadline.",
          tr: "Son teslim tarihinden önce bunu dikkatlice toplamak gerekiyor.",
        },
        {
          en: "Do you usually collect in similar situations?",
          tr: "Benzer durumlarda genellikle toplamak ister misin?",
        },
        {
          en: "She always tries to collect at the right moment.",
          tr: "Doğru zamanda toplamak için her zaman çaba gösterir.",
        },
        {
          en: "It is important to collect clearly when working in a team.",
          tr: "Bir takımda çalışırken açıkça toplamak önemlidir.",
        },
      ],
    },
    {
      id: "1-18",
      en: "complete",
      tr: "tamamlamak",
      verbType: "Main Verb",
      pronunciation: "kımpliit",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "tamamlamak" },
      ],
      examples: [
        {
          en: "I complete the report before five.",
          tr: "Raporu beşten önce tamamlarım.",
        },
        {
          en: "We need to complete this carefully before the deadline.",
          tr: "Son teslim tarihinden önce bunu dikkatlice tamamlamak gerekiyor.",
        },
        {
          en: "Do you usually complete in similar situations?",
          tr: "Benzer durumlarda genellikle tamamlamak ister misin?",
        },
        {
          en: "She always tries to complete at the right moment.",
          tr: "Doğru zamanda tamamlamak için her zaman çaba gösterir.",
        },
        {
          en: "It is important to complete clearly when working in a team.",
          tr: "Bir takımda çalışırken açıkça tamamlamak önemlidir.",
        },
      ],
    },
    {
      id: "1-19",
      en: "contact",
      tr: "iletişime geçmek",
      verbType: "Main Verb",
      pronunciation: "kontekt",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "iletişime geçmek" },
      ],
      examples: [
        {
          en: "Support contacts users within an hour.",
          tr: "Destek ekibi kullanıcılarla bir saat içinde iletişime geçer.",
        },
        {
          en: "We need to contact this carefully before the deadline.",
          tr: "Son teslim tarihinden önce bunu dikkatlice iletişime geçmek gerekiyor.",
        },
        {
          en: "Do you usually contact in similar situations?",
          tr: "Benzer durumlarda genellikle iletişime geçmek ister misin?",
        },
        {
          en: "She always tries to contact at the right moment.",
          tr: "Doğru zamanda iletişime geçmek için her zaman çaba gösterir.",
        },
        {
          en: "It is important to contact clearly when working in a team.",
          tr: "Bir takımda çalışırken açıkça iletişime geçmek önemlidir.",
        },
      ],
    },
    {
      id: "1-20",
      en: "copy",
      tr: "kopyalamak",
      verbType: "Main Verb",
      pronunciation: "copy",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "kopyalamak" },
      ],
      examples: [
        {
          en: "They often copy in daily practice.",
          tr: "Günlük pratikte sık sık kopyalamak eylemini yaparlar.",
        },
        {
          en: "She copied carefully yesterday.",
          tr: "Dün dikkatli bir şekilde kopyalamak işlemini gerçekleştirdi.",
        },
        {
          en: "He copies whenever it is needed.",
          tr: "Gerektiğinde her zaman kopyalamak konusunda adım atar.",
        },
        {
          en: "We should learn how to copy well.",
          tr: "İyi bir şekilde kopyalamak yöntemini öğrenmeliyiz.",
        },
        {
          en: "People copy more with experience.",
          tr: "İnsanlar deneyim kazandıkça daha iyi kopyalamak.",
        },
      ],
    },
    {
      id: "1-21",
      en: "cost",
      tr: "mal olmak",
      verbType: "Main Verb",
      pronunciation: "kost",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "mal olmak" },
      ],
      examples: [
        {
          en: "This jacket costs eighty dollars.",
          tr: "Bu ceket seksen dolar.",
        },
        {
          en: "The student wants to cost every day.",
          tr: "Öğrenci her gün mal olmak istiyor.",
        },
        {
          en: "You need to cost tonight.",
          tr: "Sen bu gece mal olmak zorunda.",
        },
        {
          en: "My friend wants to cost at work.",
          tr: "Arkadaşım işte mal olmak istiyor.",
        },
        {
          en: "Ali needs to cost in the room.",
          tr: "Ali odada mal olmak zorunda.",
        },
      ],
    },
    {
      id: "1-22",
      en: "cover",
      tr: "örtmek, kapatmak",
      verbType: "Main Verb",
      pronunciation: "kavır",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "örtmek" },
        { partOfSpeech: "fiil", tr: "kapatmak" },
      ],
      examples: [
        {
          en: "Cover the pot with a lid.",
          tr: "Tencereyi bir kapakla ört.",
        },
        {
          en: "Does Sara want to cover every day?",
          tr: "Sara her gün örtmek ister mi?",
        },
        {
          en: "Please cover tonight.",
          tr: "Lütfen bu gece örtmek için çaba göster.",
        },
        {
          en: "Do I want to cover at work?",
          tr: "Ben işte örtmek ister miyim?",
        },
        {
          en: "Please cover in the room.",
          tr: "Lütfen odada örtmek için çaba göster.",
        },
      ],
    },
    {
      id: "1-23",
      en: "cross",
      tr: "karşıdan karşıya geçmek",
      verbType: "Main Verb",
      pronunciation: "kros",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "karşıdan karşıya geçmek" },
      ],
      examples: [
        {
          en: "We cross the street at the crosswalk.",
          tr: "Yaya geçidinden karşıya geçeriz.",
        },
        {
          en: "We need to cross this carefully before the deadline.",
          tr: "Son teslim tarihinden önce bunu dikkatlice karşıdan karşıya geçmek gerekiyor.",
        },
        {
          en: "Do you usually cross in similar situations?",
          tr: "Benzer durumlarda genellikle karşıdan karşıya geçmek ister misin?",
        },
        {
          en: "She always tries to cross at the right moment.",
          tr: "Doğru zamanda karşıdan karşıya geçmek için her zaman çaba gösterir.",
        },
        {
          en: "It is important to cross clearly when working in a team.",
          tr: "Bir takımda çalışırken açıkça karşıdan karşıya geçmek önemlidir.",
        },
      ],
    },
    {
      id: "1-24",
      en: "cry",
      tr: "ağlamak",
      verbType: "Main Verb",
      pronunciation: "kray",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "ağlamak" },
      ],
      examples: [
        {
          en: "The baby cries when she is hungry.",
          tr: "Bebek acıktığında ağlar.",
        },
        {
          en: "He should cry every day.",
          tr: "O her gün ağlamak için hazır olmalı.",
        },
        {
          en: "Tom likes to cry tonight.",
          tr: "Tom bu gece ağlamak seviyor.",
        },
        {
          en: "The girl should cry at work.",
          tr: "Kız işte ağlamak için hazır olmalı.",
        },
        {
          en: "Kids like to cry in the room.",
          tr: "Çocuklar odada ağlamak severler.",
        },
      ],
    },
    {
      id: "1-25",
      en: "cut",
      tr: "kesmek",
      verbType: "Main Verb",
      pronunciation: "kat",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "kesmek" },
      ],
      examples: [
        {
          en: "She cuts the vegetables into small pieces.",
          tr: "Sebzeleri küçük parçalara keser.",
        },
        {
          en: "Please cut this week.",
          tr: "Lütfen bu hafta kesmek için çaba göster.",
        },
        {
          en: "Does the student want to cut at home?",
          tr: "Öğrenci evde kesmek ister mi?",
        },
        {
          en: "Please cut with friends.",
          tr: "Lütfen arkadaşlarla kesmek için çaba göster.",
        },
        {
          en: "Does my friend want to cut in the evening?",
          tr: "Arkadaşım akşam kesmek ister mi?",
        },
      ],
    },
    {
      id: "1-26",
      en: "deal",
      tr: "ilgilenmek, başa çıkmak (deal with), (kart) dağıtmak",
      verbType: "Main Verb",
      pronunciation: "diil",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "ilgilenmek, başa çıkmak (deal with)" },
        { partOfSpeech: "fiil", tr: "(kart) dağıtmak" },
      ],
      examples: [
        {
          en: "Who deals with customer complaints?",
          tr: "Müşteri şikâyetleriyle kim ilgileniyor?",
        },
        {
          en: "I'll deal with this problem tomorrow.",
          tr: "Bu sorunla yarın ilgileneceğim.",
        },
        {
          en: "She deals with stress very well.",
          tr: "Stresle çok iyi başa çıkıyor.",
        },
        {
          en: "The book deals with life in the city.",
          tr: "Kitap şehir hayatını ele alıyor.",
        },
        {
          en: "It's your turn to deal the cards.",
          tr: "Kartları dağıtma sırası sende.",
        },
      ],
    },
    {
      id: "1-27",
      en: "decide",
      tr: "karar vermek",
      verbType: "Main Verb",
      pronunciation: "disayd",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "karar vermek" },
      ],
      examples: [
        {
          en: "We decide to walk to the museum.",
          tr: "Müzeye yürüyerek gitmeye karar veririz.",
        },
        {
          en: "She likes to decide this week.",
          tr: "O bu hafta karar vermek seviyor.",
        },
        {
          en: "Sara should decide at home.",
          tr: "Sara evde karar vermek için hazır olmalı.",
        },
        {
          en: "The teacher likes to decide with friends.",
          tr: "Öğretmen arkadaşlarla karar vermek seviyor.",
        },
        {
          en: "I should decide in the evening.",
          tr: "Ben akşam karar vermek için hazır olmalı.",
        },
      ],
    },
    {
      id: "1-28",
      en: "delay",
      tr: "geciktirmek, ertelemek",
      verbType: "Main Verb",
      pronunciation: "diley",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "geciktirmek" },
        { partOfSpeech: "fiil", tr: "ertelemek" },
      ],
      examples: [
        {
          en: "Snow delays the morning flights.",
          tr: "Kar sabah uçuşlarını geciktirir.",
        },
        {
          en: "We need to delay this carefully before the deadline.",
          tr: "Son teslim tarihinden önce bunu dikkatlice geciktirmek gerekiyor.",
        },
        {
          en: "Do you usually delay in similar situations?",
          tr: "Benzer durumlarda genellikle geciktirmek ister misin?",
        },
        {
          en: "She always tries to delay at the right moment.",
          tr: "Doğru zamanda geciktirmek için her zaman çaba gösterir.",
        },
        {
          en: "It is important to delay clearly when working in a team.",
          tr: "Bir takımda çalışırken açıkça geciktirmek önemlidir.",
        },
      ],
    },
    {
      id: "1-29",
      en: "depend",
      tr: "bağlı olmak (depend on)",
      verbType: "Main Verb",
      pronunciation: "dipend",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "bağlı olmak (depend on)" },
      ],
      examples: [
        {
          en: "It depends on the weather.",
          tr: "Havaya bağlı.",
        },
        {
          en: "Can we go out tonight? — It depends.",
          tr: "Bu akşam dışarı çıkabilir miyiz? — Duruma bağlı.",
        },
        {
          en: "The price depends on the size.",
          tr: "Fiyat boyuta göre değişiyor.",
        },
        {
          en: "Children depend on their parents.",
          tr: "Çocuklar ailelerine bağımlıdır.",
        },
        {
          en: "You can depend on me.",
          tr: "Bana güvenebilirsin.",
        },
      ],
    },
    {
      id: "1-30",
      en: "describe",
      tr: "tarif etmek, tanımlamak",
      verbType: "Main Verb",
      pronunciation: "diskrayb",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "tarif etmek" },
        { partOfSpeech: "fiil", tr: "tanımlamak" },
      ],
      examples: [
        {
          en: "He describes the view from his window.",
          tr: "Penceresinden görünen manzarayı tarif ediyor.",
        },
        {
          en: "We need to describe this carefully before the deadline.",
          tr: "Son teslim tarihinden önce bunu dikkatlice tarif etmek gerekiyor.",
        },
        {
          en: "Do you usually describe in similar situations?",
          tr: "Benzer durumlarda genellikle tarif etmek ister misin?",
        },
        {
          en: "She always tries to describe at the right moment.",
          tr: "Doğru zamanda tarif etmek için her zaman çaba gösterir.",
        },
        {
          en: "It is important to describe clearly when working in a team.",
          tr: "Bir takımda çalışırken açıkça tarif etmek önemlidir.",
        },
      ],
    },
    {
      id: "1-31",
      en: "discuss",
      tr: "tartışmak",
      verbType: "Main Verb",
      pronunciation: "diskas",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "tartışmak" },
      ],
      examples: [
        {
          en: "We discuss the schedule in the morning meeting.",
          tr: "Sabah toplantısında programı tartışırız.",
        },
        {
          en: "We need to discuss this carefully before the deadline.",
          tr: "Son teslim tarihinden önce bunu dikkatlice tartışmak gerekiyor.",
        },
        {
          en: "Do you usually discuss in similar situations?",
          tr: "Benzer durumlarda genellikle tartışmak ister misin?",
        },
        {
          en: "She always tries to discuss at the right moment.",
          tr: "Doğru zamanda tartışmak için her zaman çaba gösterir.",
        },
        {
          en: "It is important to discuss clearly when working in a team.",
          tr: "Bir takımda çalışırken açıkça tartışmak önemlidir.",
        },
      ],
    },
    {
      id: "1-32",
      en: "download",
      tr: "indirmek (internetten)",
      verbType: "Main Verb",
      pronunciation: "daunloud",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "indirmek (internetten)" },
      ],
      examples: [
        {
          en: "Download the app from the store.",
          tr: "Uygulamayı mağazadan indir.",
        },
        {
          en: "I downloaded the report this morning.",
          tr: "Raporu bu sabah indirdim.",
        },
        {
          en: "She downloads music for offline use.",
          tr: "Çevrimdışı kullanım için müzik indirir.",
        },
        {
          en: "Did you download the latest version?",
          tr: "En son sürümü indirdin mi?",
        },
        {
          en: "It takes a minute to download.",
          tr: "İndirmesi bir dakika sürüyor.",
        },
      ],
    },
    {
      id: "1-33",
      en: "dream",
      tr: "hayal kurmak, rüya görmek",
      verbType: "Main Verb",
      pronunciation: "driim",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "hayal kurmak" },
        { partOfSpeech: "fiil", tr: "rüya görmek" },
      ],
      examples: [
        {
          en: "I dream of traveling the world.",
          tr: "Dünyayı gezmeyi hayal ediyorum.",
        },
        {
          en: "She dreamed about a quiet beach.",
          tr: "Sakin bir plaj rüyası gördü.",
        },
        {
          en: "Big teams dream big goals.",
          tr: "Büyük ekipler büyük hedefler kurar.",
        },
        {
          en: "We all dream sometimes.",
          tr: "Hepimiz bazen rüya görürüz.",
        },
        {
          en: "He always dreamed of opening a studio.",
          tr: "Her zaman bir stüdyo açmayı hayal etti.",
        },
      ],
    },
    {
      id: "1-34",
      en: "dress",
      tr: "elbise giymek, giyinmek, giymek",
      verbType: "Main Verb",
      pronunciation: "dres",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "elbise giymek" },
        { partOfSpeech: "fiil", tr: "giyinmek" },
        { partOfSpeech: "fiil", tr: "giymek" },
      ],
      examples: [
        {
          en: "She dresses warmly in winter.",
          tr: "Kışın kalın giyinir.",
        },
        {
          en: "Does the girl want to dress every day?",
          tr: "Kız her gün elbise giymek ister mi?",
        },
        {
          en: "Please dress tonight.",
          tr: "Lütfen bu gece elbise giymek için çaba göster.",
        },
        {
          en: "Does he want to dress at work?",
          tr: "O işte elbise giymek ister mi?",
        },
        {
          en: "Please dress in the room.",
          tr: "Lütfen odada elbise giymek için çaba göster.",
        },
      ],
    },
    {
      id: "1-35",
      en: "dry",
      tr: "kurutmak, kurumak",
      verbType: "Main Verb",
      pronunciation: "dray",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "kurutmak" },
        { partOfSpeech: "fiil", tr: "kurumak" },
      ],
      examples: [
        {
          en: "Dry your hands with this towel.",
          tr: "Ellerini bu havluyla kurula.",
        },
        {
          en: "Clothes dry faster in the sun.",
          tr: "Çamaşırlar güneşte daha hızlı kurur.",
        },
        {
          en: "She dried her hair after the shower.",
          tr: "Duştan sonra saçlarını kuruttu.",
        },
        {
          en: "The paint will dry in an hour.",
          tr: "Boya bir saat içinde kurur.",
        },
        {
          en: "Leave the dishes to dry.",
          tr: "Bulaşıkları kurumaya bırak.",
        },
      ],
    },
    {
      id: "1-36",
      en: "e-mail",
      tr: "e-posta göndermek, e-posta atmak",
      verbType: "Main Verb",
      pronunciation: "iimeyl",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "e-posta göndermek" },
        { partOfSpeech: "fiil", tr: "e-posta atmak" },
      ],
      examples: [
        {
          en: "I'll e-mail you the photos tonight.",
          tr: "Fotoğrafları bu akşam sana e-postayla gönderirim.",
        },
        {
          en: "She e-mailed her teacher about the homework.",
          tr: "Ödev hakkında öğretmenine e-posta attı.",
        },
        {
          en: "Can you e-mail me the address?",
          tr: "Adresi bana e-postayla gönderebilir misin?",
        },
        {
          en: "He e-mails his parents every Sunday.",
          tr: "Her pazar ailesine e-posta atıyor.",
        },
        {
          en: "Please e-mail us if you have any questions.",
          tr: "Sorunuz olursa lütfen bize e-posta gönderin.",
        },
      ],
    },
    {
      id: "1-37",
      en: "earn",
      tr: "para kazanmak",
      verbType: "Main Verb",
      pronunciation: "örn",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "para kazanmak" },
      ],
      examples: [
        {
          en: "She earns a good salary as an engineer.",
          tr: "Mühendis olarak iyi bir maaş kazanıyor.",
        },
        {
          en: "We need to earn this carefully before the deadline.",
          tr: "Son teslim tarihinden önce bunu dikkatlice para kazanmak gerekiyor.",
        },
        {
          en: "Do you usually earn in similar situations?",
          tr: "Benzer durumlarda genellikle para kazanmak ister misin?",
        },
        {
          en: "She always tries to earn at the right moment.",
          tr: "Doğru zamanda para kazanmak için her zaman çaba gösterir.",
        },
        {
          en: "It is important to earn clearly when working in a team.",
          tr: "Bir takımda çalışırken açıkça para kazanmak önemlidir.",
        },
      ],
    },
    {
      id: "1-38",
      en: "end",
      tr: "son bulmak, sona ermek, son vermek, bitmek, bitirmek",
      verbType: "Main Verb",
      pronunciation: "end",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "son bulmak" },
        { partOfSpeech: "fiil", tr: "sona ermek" },
        { partOfSpeech: "fiil", tr: "son vermek" },
        { partOfSpeech: "fiil", tr: "bitmek" },
        { partOfSpeech: "fiil", tr: "bitirmek" },
      ],
      examples: [
        {
          en: "The movie ends with a happy scene.",
          tr: "Film mutlu bir sahneyle biter.",
        },
        {
          en: "Does the student want to end every day?",
          tr: "Öğrenci her gün son bulmak ister mi?",
        },
        {
          en: "Please end tonight.",
          tr: "Lütfen bu gece son bulmak için çaba göster.",
        },
        {
          en: "Does my friend want to end at work?",
          tr: "Arkadaşım işte son bulmak ister mi?",
        },
        {
          en: "Please end in the room.",
          tr: "Lütfen odada son bulmak için çaba göster.",
        },
      ],
    },
    {
      id: "1-39",
      en: "enter",
      tr: "girmek",
      verbType: "Main Verb",
      pronunciation: "entır",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "girmek" },
      ],
      examples: [
        {
          en: "They enter the classroom quietly.",
          tr: "Sınıfa sessizce giriyorlar.",
        },
        {
          en: "Sara should enter every day.",
          tr: "Sara her gün girmek için hazır olmalı.",
        },
        {
          en: "The teacher likes to enter tonight.",
          tr: "Öğretmen bu gece girmek seviyor.",
        },
        {
          en: "I should enter at work.",
          tr: "Ben işte girmek için hazır olmalı.",
        },
        {
          en: "She likes to enter in the room.",
          tr: "O odada girmek seviyor.",
        },
      ],
    },
    {
      id: "1-40",
      en: "explain",
      tr: "açıklamak",
      verbType: "Main Verb",
      pronunciation: "ikspleyn",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "açıklamak" },
      ],
      examples: [
        {
          en: "The teacher explains the grammar rule clearly.",
          tr: "Öğretmen dil bilgisi kuralını açıkça anlatıyor.",
        },
        {
          en: "We need to explain this carefully before the deadline.",
          tr: "Son teslim tarihinden önce bunu dikkatlice açıklamak gerekiyor.",
        },
        {
          en: "Do you usually explain in similar situations?",
          tr: "Benzer durumlarda genellikle açıklamak ister misin?",
        },
        {
          en: "She always tries to explain at the right moment.",
          tr: "Doğru zamanda açıklamak için her zaman çaba gösterir.",
        },
        {
          en: "It is important to explain clearly when working in a team.",
          tr: "Bir takımda çalışırken açıkça açıklamak önemlidir.",
        },
      ],
    },
    {
      id: "1-41",
      en: "fail",
      tr: "başarısız olmak, kalmak",
      verbType: "Main Verb",
      pronunciation: "feyl",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "başarısız olmak" },
        { partOfSpeech: "fiil", tr: "kalmak" },
      ],
      examples: [
        {
          en: "The plan fails without proper preparation.",
          tr: "Plan, düzgün bir hazırlık olmadan başarısız olur.",
        },
        {
          en: "We need to fail this carefully before the deadline.",
          tr: "Son teslim tarihinden önce bunu dikkatlice başarısız olmak gerekiyor.",
        },
        {
          en: "Do you usually fail in similar situations?",
          tr: "Benzer durumlarda genellikle başarısız olmak ister misin?",
        },
        {
          en: "She always tries to fail at the right moment.",
          tr: "Doğru zamanda başarısız olmak için her zaman çaba gösterir.",
        },
        {
          en: "It is important to fail clearly when working in a team.",
          tr: "Bir takımda çalışırken açıkça başarısız olmak önemlidir.",
        },
      ],
    },
    {
      id: "1-42",
      en: "fall",
      tr: "düşmek",
      verbType: "Main Verb",
      pronunciation: "fool",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "düşmek" },
      ],
      examples: [
        {
          en: "Leaves fall from the trees in autumn.",
          tr: "Sonbaharda yapraklar ağaçlardan düşer.",
        },
        {
          en: "Does her mom want to fall every day?",
          tr: "Annesi her gün düşmek ister mi?",
        },
        {
          en: "Please fall tonight.",
          tr: "Lütfen bu gece düşmek için çaba göster.",
        },
        {
          en: "Does my brother want to fall at work?",
          tr: "Erkek kardeşim işte düşmek ister mi?",
        },
        {
          en: "Please fall in the room.",
          tr: "Lütfen odada düşmek için çaba göster.",
        },
      ],
    },
    {
      id: "1-43",
      en: "farm",
      tr: "çiftçilik yapmak, tarım yapmak",
      verbType: "Main Verb",
      pronunciation: "faarm",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "çiftçilik yapmak" },
        { partOfSpeech: "fiil", tr: "tarım yapmak" },
      ],
      examples: [
        {
          en: "My grandparents farm a small piece of land near the village.",
          tr: "Büyükannemle büyükbabam köyün yakınında küçük bir arazide çiftçilik yapıyor.",
        },
        {
          en: "They farmed wheat and corn for thirty years.",
          tr: "Otuz yıl boyunca buğday ve mısır yetiştirdiler.",
        },
        {
          en: "Do you want to farm when you grow up?",
          tr: "Büyüyünce çiftçilik yapmak ister misin?",
        },
        {
          en: "Many families in this valley still farm the old way.",
          tr: "Bu vadideki birçok aile hâlâ eski usulle tarım yapıyor.",
        },
        {
          en: "He left the city to farm organic vegetables.",
          tr: "Organik sebze yetiştirmek için şehirden ayrıldı.",
        },
      ],
    },
    {
      id: "1-44",
      en: "fill",
      tr: "doldurmak",
      verbType: "Main Verb",
      pronunciation: "fil",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "doldurmak" },
      ],
      examples: [
        {
          en: "He fills the bottle with cold water.",
          tr: "Şişeyi soğuk suyla doldurur.",
        },
        {
          en: "Please fill this week.",
          tr: "Lütfen bu hafta doldurmak için çaba göster.",
        },
        {
          en: "Does he want to fill at home?",
          tr: "O evde doldurmak ister mi?",
        },
        {
          en: "Please fill with friends.",
          tr: "Lütfen arkadaşlarla doldurmak için çaba göster.",
        },
        {
          en: "Does the girl want to fill in the evening?",
          tr: "Kız akşam doldurmak ister mi?",
        },
      ],
    },
    {
      id: "1-45",
      en: "focus",
      tr: "odaklanmak",
      verbType: "Main Verb",
      pronunciation: "foukıs",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "odaklanmak" },
      ],
      examples: [
        {
          en: "I can't focus with all this noise.",
          tr: "Bu kadar gürültüde odaklanamıyorum.",
        },
        {
          en: "Focus on the most important questions first.",
          tr: "Önce en önemli sorulara odaklan.",
        },
        {
          en: "The meeting focused on next year's budget.",
          tr: "Toplantı gelecek yılın bütçesine odaklandı.",
        },
        {
          en: "She needs to focus more on her studies.",
          tr: "Derslerine daha fazla odaklanması gerekiyor.",
        },
        {
          en: "Focus the camera before you take the photo.",
          tr: "Fotoğrafı çekmeden önce kameranın odağını ayarla.",
        },
      ],
    },
    {
      id: "1-46",
      en: "follow",
      tr: "takip etmek",
      verbType: "Main Verb",
      pronunciation: "folov",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "takip etmek" },
      ],
      examples: [
        {
          en: "Please follow the signs to the exit.",
          tr: "Lütfen çıkıştaki tabelaları takip et.",
        },
        {
          en: "The girl should follow every day.",
          tr: "Kız her gün takip etmek için hazır olmalı.",
        },
        {
          en: "Kids like to follow tonight.",
          tr: "Çocuklar bu gece takip etmek severler.",
        },
        {
          en: "He should follow at work.",
          tr: "O işte takip etmek için hazır olmalı.",
        },
        {
          en: "Tom likes to follow in the room.",
          tr: "Tom odada takip etmek seviyor.",
        },
      ],
    },
    {
      id: "1-47",
      en: "forget",
      tr: "unutmak",
      verbType: "Main Verb",
      pronunciation: "fırget",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "unutmak" },
      ],
      examples: [
        {
          en: "He forgets his umbrella on sunny days.",
          tr: "Güneşli günlerde şemsiyesini unutur.",
        },
        {
          en: "Please forget this week.",
          tr: "Lütfen bu hafta unutmak için çaba göster.",
        },
        {
          en: "Does my friend want to forget at home?",
          tr: "Arkadaşım evde unutmak ister mi?",
        },
        {
          en: "Please forget with friends.",
          tr: "Lütfen arkadaşlarla unutmak için çaba göster.",
        },
        {
          en: "Does the student want to forget in the evening?",
          tr: "Öğrenci akşam unutmak ister mi?",
        },
      ],
    },
    {
      id: "1-48",
      en: "grow",
      tr: "büyümek, yetişmek, yetiştirmek, büyütmek",
      verbType: "Main Verb",
      pronunciation: "grov",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "büyümek" },
        { partOfSpeech: "fiil", tr: "yetişmek" },
        { partOfSpeech: "fiil", tr: "yetiştirmek" },
        { partOfSpeech: "fiil", tr: "büyütmek" },
      ],
      examples: [
        {
          en: "Tomatoes grow well in this soil.",
          tr: "Domates bu toprakta iyi yetişir.",
        },
        {
          en: "Tom needs to grow this week.",
          tr: "Tom bu hafta büyümek zorunda.",
        },
        {
          en: "The girl wants to grow at home.",
          tr: "Kız evde büyümek istiyor.",
        },
        {
          en: "Kids need to grow with friends.",
          tr: "Çocuklar arkadaşlarla büyümek zorunda.",
        },
        {
          en: "He wants to grow in the evening.",
          tr: "O akşam büyümek istiyor.",
        },
      ],
    },
    {
      id: "1-49",
      en: "guess",
      tr: "tahmin etmek, tahminde bulunmak",
      verbType: "Main Verb",
      pronunciation: "ges",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "tahmin etmek" },
        { partOfSpeech: "fiil", tr: "tahminde bulunmak" },
      ],
      examples: [
        {
          en: "I guess the package contains books.",
          tr: "Paketin kitap içerdiğini tahmin ediyorum.",
        },
        {
          en: "The student should guess every day.",
          tr: "Öğrenci her gün tahmin etmek için hazır olmalı.",
        },
        {
          en: "You like to guess tonight.",
          tr: "Sen bu gece tahmin etmek seversin.",
        },
        {
          en: "My friend should guess at work.",
          tr: "Arkadaşım işte tahmin etmek için hazır olmalı.",
        },
        {
          en: "Ali likes to guess in the room.",
          tr: "Ali odada tahmin etmek seviyor.",
        },
      ],
    },
    {
      id: "1-50",
      en: "happen",
      tr: "meydana gelmek, olmak",
      verbType: "Main Verb",
      pronunciation: "hepın",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "meydana gelmek" },
        { partOfSpeech: "fiil", tr: "olmak" },
      ],
      examples: [
        {
          en: "Small delays happen during rush hour.",
          tr: "Yoğun saatlerde küçük gecikmeler olur.",
        },
        {
          en: "Please happen this week.",
          tr: "Lütfen bu hafta meydana gelmek için çaba göster.",
        },
        {
          en: "Does my brother want to happen at home?",
          tr: "Erkek kardeşim evde meydana gelmek ister mi?",
        },
        {
          en: "Please happen with friends.",
          tr: "Lütfen arkadaşlarla meydana gelmek için çaba göster.",
        },
        {
          en: "Does her mom want to happen in the evening?",
          tr: "Annesi akşam meydana gelmek ister mi?",
        },
      ],
    },
    {
      id: "1-51",
      en: "hate",
      tr: "nefret etmek",
      verbType: "Main Verb",
      pronunciation: "heyt",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "nefret etmek" },
      ],
      examples: [
        {
          en: "He hates traffic jams in the morning.",
          tr: "Sabah trafik sıkışıklığından nefret eder.",
        },
        {
          en: "Sara wants to hate every day.",
          tr: "Sara her gün nefret etmek istiyor.",
        },
        {
          en: "The teacher needs to hate tonight.",
          tr: "Öğretmen bu gece nefret etmek zorunda.",
        },
        {
          en: "I want to hate at work.",
          tr: "Ben işte nefret etmek istiyorum.",
        },
        {
          en: "She needs to hate in the room.",
          tr: "O odada nefret etmek zorunda.",
        },
      ],
    },
    {
      id: "1-52",
      en: "heat",
      tr: "ısıtmak",
      verbType: "Main Verb",
      pronunciation: "hiit",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "ısıtmak" },
      ],
      examples: [
        {
          en: "Heat the soup for five minutes.",
          tr: "Çorbayı beş dakika ısıt.",
        },
        {
          en: "We heat the house with gas.",
          tr: "Evi doğalgazla ısıtıyoruz.",
        },
        {
          en: "Can you heat up my coffee in the microwave?",
          tr: "Kahvemi mikrodalgada ısıtabilir misin?",
        },
        {
          en: "Heat the oil before you add the onions.",
          tr: "Soğanları eklemeden önce yağı ısıt.",
        },
        {
          en: "The sun heated the water in the pool.",
          tr: "Güneş havuzdaki suyu ısıttı.",
        },
      ],
    },
    {
      id: "1-53",
      en: "hike",
      tr: "doğa yürüyüşü yapmak",
      verbType: "Main Verb",
      pronunciation: "hayk",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "doğa yürüyüşü yapmak" },
      ],
      examples: [
        {
          en: "We hiked in the mountains last weekend.",
          tr: "Geçen hafta sonu dağlarda yürüyüş yaptık.",
        },
        {
          en: "Do you like to hike?",
          tr: "Doğa yürüyüşünü sever misin?",
        },
        {
          en: "They hiked ten miles in one day.",
          tr: "Bir günde on mil yürüdüler.",
        },
        {
          en: "We're going to hike to the top of the hill.",
          tr: "Tepenin zirvesine yürüyeceğiz.",
        },
        {
          en: "She hikes every Sunday with her dog.",
          tr: "Her pazar köpeğiyle yürüyüş yapıyor.",
        },
      ],
    },
    {
      id: "1-54",
      en: "hit",
      tr: "vurmak, çarpmak",
      verbType: "Main Verb",
      pronunciation: "hit",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "vurmak" },
        { partOfSpeech: "fiil", tr: "çarpmak" },
      ],
      examples: [
        {
          en: "The ball hits the net softly.",
          tr: "Top ağa yumuşakça çarpar.",
        },
        {
          en: "Her mom should hit every day.",
          tr: "Annesi her gün vurmak için hazır olmalı.",
        },
        {
          en: "They like to hit tonight.",
          tr: "Onlar bu gece vurmak severler.",
        },
        {
          en: "My brother should hit at work.",
          tr: "Erkek kardeşim işte vurmak için hazır olmalı.",
        },
        {
          en: "The boy likes to hit in the room.",
          tr: "Çocuk odada vurmak seviyor.",
        },
      ],
    },
    {
      id: "1-55",
      en: "hold",
      tr: "tutmak, düzenlemek, elinde bulundurmak",
      verbType: "Main Verb",
      pronunciation: "hovld",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "tutmak" },
        { partOfSpeech: "fiil", tr: "düzenlemek" },
        { partOfSpeech: "fiil", tr: "elinde bulundurmak" },
      ],
      examples: [
        {
          en: "She holds the umbrella over both of us.",
          tr: "Şemsiyeyi ikimizin üzerinde tutuyor.",
        },
        {
          en: "Please hold this week.",
          tr: "Lütfen bu hafta tutmak için çaba göster.",
        },
        {
          en: "Does Sara want to hold at home?",
          tr: "Sara evde tutmak ister mi?",
        },
        {
          en: "Please hold with friends.",
          tr: "Lütfen arkadaşlarla tutmak için çaba göster.",
        },
        {
          en: "Do I want to hold in the evening?",
          tr: "Ben akşam tutmak ister miyim?",
        },
      ],
    },
    {
      id: "1-56",
      en: "hope",
      tr: "umut etmek, umutlanmak, ümitlenmek, ummak",
      verbType: "Main Verb",
      pronunciation: "hovp",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "umut etmek" },
        { partOfSpeech: "fiil", tr: "umutlanmak" },
        { partOfSpeech: "fiil", tr: "ümitlenmek" },
        { partOfSpeech: "fiil", tr: "ummak" },
      ],
      examples: [
        {
          en: "She hopes for sunny weather tomorrow.",
          tr: "Yarın güneşli hava umuyor.",
        },
        {
          en: "Ayşe wants to hope every day.",
          tr: "Ayşe her gün umut etmek istiyor.",
        },
        {
          en: "His dad needs to hope tonight.",
          tr: "Babası bu gece umut etmek zorunda.",
        },
        {
          en: "We want to hope at work.",
          tr: "Biz işte umut etmek istiyoruz.",
        },
        {
          en: "My sister needs to hope in the room.",
          tr: "Kız kardeşim odada umut etmek zorunda.",
        },
      ],
    },
    {
      id: "1-57",
      en: "hurry",
      tr: "acele etmek",
      verbType: "Main Verb",
      pronunciation: "hari",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "acele etmek" },
      ],
      examples: [
        {
          en: "We hurry to catch the last bus.",
          tr: "Son otobüse yetişmek için acele ederiz.",
        },
        {
          en: "We need to hurry this carefully before the deadline.",
          tr: "Son teslim tarihinden önce bunu dikkatlice acele etmek gerekiyor.",
        },
        {
          en: "Do you usually hurry in similar situations?",
          tr: "Benzer durumlarda genellikle acele etmek ister misin?",
        },
        {
          en: "She always tries to hurry at the right moment.",
          tr: "Doğru zamanda acele etmek için her zaman çaba gösterir.",
        },
        {
          en: "It is important to hurry clearly when working in a team.",
          tr: "Bir takımda çalışırken açıkça acele etmek önemlidir.",
        },
      ],
    },
    {
      id: "1-58",
      en: "hurt",
      tr: "incitmek, acımak",
      verbType: "Main Verb",
      pronunciation: "hört",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "incitmek" },
        { partOfSpeech: "fiil", tr: "acımak" },
      ],
      examples: [
        {
          en: "His knee hurts after running.",
          tr: "Koştuktan sonra dizi ağrır.",
        },
        {
          en: "We need to hurt this carefully before the deadline.",
          tr: "Son teslim tarihinden önce bunu dikkatlice incitmek gerekiyor.",
        },
        {
          en: "Do you usually hurt in similar situations?",
          tr: "Benzer durumlarda genellikle incitmek ister misin?",
        },
        {
          en: "She always tries to hurt at the right moment.",
          tr: "Doğru zamanda incitmek için her zaman çaba gösterir.",
        },
        {
          en: "It is important to hurt clearly when working in a team.",
          tr: "Bir takımda çalışırken açıkça incitmek önemlidir.",
        },
      ],
    },
    {
      id: "1-59",
      en: "improve",
      tr: "geliştirmek",
      verbType: "Main Verb",
      pronunciation: "impruuv",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "geliştirmek" },
      ],
      examples: [
        {
          en: "Daily practice improves your speaking skills.",
          tr: "Günlük pratik konuşma becerilerini geliştirir.",
        },
        {
          en: "We need to improve this carefully before the deadline.",
          tr: "Son teslim tarihinden önce bunu dikkatlice geliştirmek gerekiyor.",
        },
        {
          en: "Do you usually improve in similar situations?",
          tr: "Benzer durumlarda genellikle geliştirmek ister misin?",
        },
        {
          en: "She always tries to improve at the right moment.",
          tr: "Doğru zamanda geliştirmek için her zaman çaba gösterir.",
        },
        {
          en: "It is important to improve clearly when working in a team.",
          tr: "Bir takımda çalışırken açıkça geliştirmek önemlidir.",
        },
      ],
    },
    {
      id: "1-60",
      en: "include",
      tr: "dahil etmek, içermek, kapsamak",
      verbType: "Main Verb",
      pronunciation: "inkluud",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "dahil etmek" },
        { partOfSpeech: "fiil", tr: "içermek" },
        { partOfSpeech: "fiil", tr: "kapsamak" },
      ],
      examples: [
        {
          en: "The ticket includes a guided tour.",
          tr: "Bilet rehberli turu kapsar.",
        },
        {
          en: "The boy needs to include this week.",
          tr: "Çocuk bu hafta dahil etmek zorunda.",
        },
        {
          en: "Her mom wants to include at home.",
          tr: "Annesi evde dahil etmek istiyor.",
        },
        {
          en: "They need to include with friends.",
          tr: "Onlar arkadaşlarla dahil etmek zorunda.",
        },
        {
          en: "My brother wants to include in the evening.",
          tr: "Erkek kardeşim akşam dahil etmek istiyor.",
        },
      ],
    },
    {
      id: "1-61",
      en: "join",
      tr: "birleştirmek, katılmak, üye olmak, bağlamak",
      verbType: "Main Verb",
      pronunciation: "coyn",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "birleştirmek" },
        { partOfSpeech: "fiil", tr: "katılmak" },
        { partOfSpeech: "fiil", tr: "üye olmak" },
        { partOfSpeech: "fiil", tr: "bağlamak" },
      ],
      examples: [
        {
          en: "We join the sports club in October.",
          tr: "Ekimde spor kulübüne katılırız.",
        },
        {
          en: "The girl wants to join every day.",
          tr: "Kız her gün birleştirmek istiyor.",
        },
        {
          en: "Kids need to join tonight.",
          tr: "Çocuklar bu gece birleştirmek zorunda.",
        },
        {
          en: "He wants to join at work.",
          tr: "O işte birleştirmek istiyor.",
        },
        {
          en: "Tom needs to join in the room.",
          tr: "Tom odada birleştirmek zorunda.",
        },
      ],
    },
    {
      id: "1-62",
      en: "jump",
      tr: "zıplamak, atlamak",
      verbType: "Main Verb",
      pronunciation: "camp",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "zıplamak" },
        { partOfSpeech: "fiil", tr: "atlamak" },
      ],
      examples: [
        {
          en: "The cat jumps onto the sofa.",
          tr: "Kedi kanepenin üzerine zıplıyor.",
        },
        {
          en: "You like to jump this week.",
          tr: "Sen bu hafta zıplamak seversin.",
        },
        {
          en: "My friend should jump at home.",
          tr: "Arkadaşım evde zıplamak için hazır olmalı.",
        },
        {
          en: "Ali likes to jump with friends.",
          tr: "Ali arkadaşlarla zıplamak seviyor.",
        },
        {
          en: "The student should jump in the evening.",
          tr: "Öğrenci akşam zıplamak için hazır olmalı.",
        },
      ],
    },
    {
      id: "1-63",
      en: "keep",
      tr: "tutmak, saklamak, muhafaza etmek",
      verbType: "Main Verb",
      pronunciation: "kiip",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "tutmak" },
        { partOfSpeech: "fiil", tr: "saklamak" },
        { partOfSpeech: "fiil", tr: "muhafaza etmek" },
      ],
      examples: [
        {
          en: "She keeps her notes in a folder.",
          tr: "Notlarını bir dosyada saklar.",
        },
        {
          en: "Does my brother want to keep every day?",
          tr: "Erkek kardeşim her gün tutmak ister mi?",
        },
        {
          en: "Please keep tonight.",
          tr: "Lütfen bu gece tutmak için çaba göster.",
        },
        {
          en: "Does her mom want to keep at work?",
          tr: "Annesi işte tutmak ister mi?",
        },
        {
          en: "Please keep in the room.",
          tr: "Lütfen odada tutmak için çaba göster.",
        },
      ],
    },
    {
      id: "1-64",
      en: "kill",
      tr: "öldürmek",
      verbType: "Main Verb",
      pronunciation: "kil",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "öldürmek" },
      ],
      examples: [
        {
          en: "Extreme heat kills sensitive crops.",
          tr: "Aşırı sıcak hassas ürünleri öldürür.",
        },
        {
          en: "We need to kill this carefully before the deadline.",
          tr: "Son teslim tarihinden önce bunu dikkatlice öldürmek gerekiyor.",
        },
        {
          en: "Do you usually kill in similar situations?",
          tr: "Benzer durumlarda genellikle öldürmek ister misin?",
        },
        {
          en: "She always tries to kill at the right moment.",
          tr: "Doğru zamanda öldürmek için her zaman çaba gösterir.",
        },
        {
          en: "It is important to kill clearly when working in a team.",
          tr: "Bir takımda çalışırken açıkça öldürmek önemlidir.",
        },
      ],
    },
    {
      id: "1-65",
      en: "kiss",
      tr: "öpmek",
      verbType: "Main Verb",
      pronunciation: "kis",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "öpmek" },
      ],
      examples: [
        {
          en: "The parent kisses the child goodnight.",
          tr: "Ebeveyn çocuğunu iyi geceler diyerek öper.",
        },
        {
          en: "We should kiss every day.",
          tr: "Biz her gün öpmek için hazır olmalı.",
        },
        {
          en: "My sister likes to kiss tonight.",
          tr: "Kız kardeşim bu gece öpmek seviyor.",
        },
        {
          en: "Ayşe should kiss at work.",
          tr: "Ayşe işte öpmek için hazır olmalı.",
        },
        {
          en: "His dad likes to kiss in the room.",
          tr: "Babası odada öpmek seviyor.",
        },
      ],
    },
    {
      id: "1-66",
      en: "laugh",
      tr: "gülmek, kahkaha atmak",
      verbType: "Main Verb",
      pronunciation: "lef",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "gülmek" },
        { partOfSpeech: "fiil", tr: "kahkaha atmak" },
      ],
      examples: [
        {
          en: "Everyone laughs at the cartoon.",
          tr: "Herkes çizgi filme gülüyor.",
        },
        {
          en: "They like to laugh this week.",
          tr: "Onlar bu hafta gülmek severler.",
        },
        {
          en: "My brother should laugh at home.",
          tr: "Erkek kardeşim evde gülmek için hazır olmalı.",
        },
        {
          en: "The boy likes to laugh with friends.",
          tr: "Çocuk arkadaşlarla gülmek seviyor.",
        },
        {
          en: "Her mom should laugh in the evening.",
          tr: "Annesi akşam gülmek için hazır olmalı.",
        },
      ],
    },
    {
      id: "1-67",
      en: "lend",
      tr: "ödünç vermek",
      verbType: "Main Verb",
      pronunciation: "lend",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "ödünç vermek" },
      ],
      examples: [
        {
          en: "She lends me her umbrella on rainy days.",
          tr: "Yağmurlu günlerde şemsiyesini bana ödünç verir.",
        },
        {
          en: "We need to lend this carefully before the deadline.",
          tr: "Son teslim tarihinden önce bunu dikkatlice ödünç vermek gerekiyor.",
        },
        {
          en: "Do you usually lend in similar situations?",
          tr: "Benzer durumlarda genellikle ödünç vermek ister misin?",
        },
        {
          en: "She always tries to lend at the right moment.",
          tr: "Doğru zamanda ödünç vermek için her zaman çaba gösterir.",
        },
        {
          en: "It is important to lend clearly when working in a team.",
          tr: "Bir takımda çalışırken açıkça ödünç vermek önemlidir.",
        },
      ],
    },
    {
      id: "1-68",
      en: "lie",
      tr: "yalan söylemek, uzanmak",
      verbType: "Main Verb",
      pronunciation: "lay",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "yalan söylemek" },
        { partOfSpeech: "fiil", tr: "uzanmak" },
      ],
      examples: [
        {
          en: "He lies on the sofa after a long day.",
          tr: "Uzun bir günün ardından kanepede uzanır.",
        },
        {
          en: "We need to lie this carefully before the deadline.",
          tr: "Son teslim tarihinden önce bunu dikkatlice yalan söylemek gerekiyor.",
        },
        {
          en: "Do you usually lie in similar situations?",
          tr: "Benzer durumlarda genellikle yalan söylemek ister misin?",
        },
        {
          en: "She always tries to lie at the right moment.",
          tr: "Doğru zamanda yalan söylemek için her zaman çaba gösterir.",
        },
        {
          en: "It is important to lie clearly when working in a team.",
          tr: "Bir takımda çalışırken açıkça yalan söylemek önemlidir.",
        },
      ],
    },
    {
      id: "1-69",
      en: "lose",
      tr: "kaybetmek, yitirmek, mağlup olmak",
      verbType: "Main Verb",
      pronunciation: "luuz",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "kaybetmek" },
        { partOfSpeech: "fiil", tr: "yitirmek" },
        { partOfSpeech: "fiil", tr: "mağlup olmak" },
      ],
      examples: [
        {
          en: "He loses his pen every week.",
          tr: "Her hafta kalemini kaybeder.",
        },
        {
          en: "I want to lose every day.",
          tr: "Ben her gün kaybetmek istiyorum.",
        },
        {
          en: "She needs to lose tonight.",
          tr: "O bu gece kaybetmek zorunda.",
        },
        {
          en: "Sara wants to lose at work.",
          tr: "Sara işte kaybetmek istiyor.",
        },
        {
          en: "The teacher needs to lose in the room.",
          tr: "Öğretmen odada kaybetmek zorunda.",
        },
      ],
    },
    {
      id: "1-70",
      en: "matter",
      tr: "önem taşımak",
      verbType: "Main Verb",
      pronunciation: "metır",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "önem taşımak" },
      ],
      examples: [
        {
          en: "Consistency matters more than speed.",
          tr: "Tutarlılık hızdan daha önemlidir.",
        },
        {
          en: "We need to matter this carefully before the deadline.",
          tr: "Son teslim tarihinden önce bunu dikkatlice önem taşımak gerekiyor.",
        },
        {
          en: "Do you usually matter in similar situations?",
          tr: "Benzer durumlarda genellikle önem taşımak ister misin?",
        },
        {
          en: "She always tries to matter at the right moment.",
          tr: "Doğru zamanda önem taşımak için her zaman çaba gösterir.",
        },
        {
          en: "It is important to matter clearly when working in a team.",
          tr: "Bir takımda çalışırken açıkça önem taşımak önemlidir.",
        },
      ],
    },
    {
      id: "1-71",
      en: "mean",
      tr: "anlamak, anlamına gelmek",
      verbType: "Main Verb",
      pronunciation: "miin",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "anlamak" },
        { partOfSpeech: "fiil", tr: "anlamına gelmek" },
      ],
      examples: [
        {
          en: "This red sign means stop.",
          tr: "Bu kırmızı işaret dur anlamına gelir.",
        },
        {
          en: "My brother should mean every day.",
          tr: "Erkek kardeşim her gün anlamak için hazır olmalı.",
        },
        {
          en: "The boy likes to mean tonight.",
          tr: "Çocuk bu gece anlamak seviyor.",
        },
        {
          en: "Her mom should mean at work.",
          tr: "Annesi işte anlamak için hazır olmalı.",
        },
        {
          en: "They like to mean in the room.",
          tr: "Onlar odada anlamak severler.",
        },
      ],
    },
    {
      id: "1-72",
      en: "miss",
      tr: "kaçırmak, özlemek, ıskalamak",
      verbType: "Main Verb",
      pronunciation: "mis",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "kaçırmak" },
        { partOfSpeech: "fiil", tr: "özlemek" },
        { partOfSpeech: "fiil", tr: "ıskalamak" },
      ],
      examples: [
        {
          en: "I miss my hometown during holidays.",
          tr: "Tatillerde memleketimi özlerim.",
        },
        {
          en: "Tom likes to miss this week.",
          tr: "Tom bu hafta kaçırmak seviyor.",
        },
        {
          en: "The girl should miss at home.",
          tr: "Kız evde kaçırmak için hazır olmalı.",
        },
        {
          en: "Kids like to miss with friends.",
          tr: "Çocuklar arkadaşlarla kaçırmak severler.",
        },
        {
          en: "He should miss in the evening.",
          tr: "O akşam kaçırmak için hazır olmalı.",
        },
      ],
    },
    {
      id: "1-73",
      en: "mix",
      tr: "karıştırmak",
      verbType: "Main Verb",
      pronunciation: "miks",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "karıştırmak" },
      ],
      examples: [
        {
          en: "Mix the flour and water in a bowl.",
          tr: "Unu ve suyu bir kasede karıştır.",
        },
        {
          en: "Does the student want to mix every day?",
          tr: "Öğrenci her gün karıştırmak ister mi?",
        },
        {
          en: "Please mix tonight.",
          tr: "Lütfen bu gece karıştırmak için çaba göster.",
        },
        {
          en: "Does my friend want to mix at work?",
          tr: "Arkadaşım işte karıştırmak ister mi?",
        },
        {
          en: "Please mix in the room.",
          tr: "Lütfen odada karıştırmak için çaba göster.",
        },
      ],
    },
    {
      id: "1-74",
      en: "move",
      tr: "taşınmak, hareket etmek",
      verbType: "Main Verb",
      pronunciation: "muuv",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "taşınmak" },
        { partOfSpeech: "fiil", tr: "hareket etmek" },
      ],
      examples: [
        {
          en: "They move to a larger flat next month.",
          tr: "Gelecek ay daha büyük bir daireye taşınırlar.",
        },
        {
          en: "They need to move this week.",
          tr: "Onlar bu hafta taşınmak zorunda.",
        },
        {
          en: "My brother wants to move at home.",
          tr: "Erkek kardeşim evde taşınmak istiyor.",
        },
        {
          en: "The boy needs to move with friends.",
          tr: "Çocuk arkadaşlarla taşınmak zorunda.",
        },
        {
          en: "Her mom wants to move in the evening.",
          tr: "Annesi akşam taşınmak istiyor.",
        },
      ],
    },
    {
      id: "1-75",
      en: "offer",
      tr: "teklif etmek",
      verbType: "Main Verb",
      pronunciation: "ofır",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "teklif etmek" },
      ],
      examples: [
        {
          en: "They offer free coffee to all guests.",
          tr: "Tüm misafirlere ücretsiz kahve ikram ederler.",
        },
        {
          en: "We need to offer this carefully before the deadline.",
          tr: "Son teslim tarihinden önce bunu dikkatlice teklif etmek gerekiyor.",
        },
        {
          en: "Do you usually offer in similar situations?",
          tr: "Benzer durumlarda genellikle teklif etmek ister misin?",
        },
        {
          en: "She always tries to offer at the right moment.",
          tr: "Doğru zamanda teklif etmek için her zaman çaba gösterir.",
        },
        {
          en: "It is important to offer clearly when working in a team.",
          tr: "Bir takımda çalışırken açıkça teklif etmek önemlidir.",
        },
      ],
    },
    {
      id: "1-76",
      en: "order",
      tr: "emretmek, sipariş vermek, ısmarlamak",
      verbType: "Main Verb",
      pronunciation: "ordır",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "emretmek" },
        { partOfSpeech: "fiil", tr: "sipariş vermek" },
        { partOfSpeech: "fiil", tr: "ısmarlamak" },
      ],
      examples: [
        {
          en: "She orders soup and salad for lunch.",
          tr: "Öğle yemeği için çorba ve salata sipariş eder.",
        },
        {
          en: "He wants to order every day.",
          tr: "O her gün emretmek istiyor.",
        },
        {
          en: "Tom needs to order tonight.",
          tr: "Tom bu gece emretmek zorunda.",
        },
        {
          en: "The girl wants to order at work.",
          tr: "Kız işte emretmek istiyor.",
        },
        {
          en: "Kids need to order in the room.",
          tr: "Çocuklar odada emretmek zorunda.",
        },
      ],
    },
    {
      id: "1-77",
      en: "pack",
      tr: "paketlemek, bavul hazırlamak",
      verbType: "Main Verb",
      pronunciation: "pek",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "paketlemek" },
        { partOfSpeech: "fiil", tr: "bavul hazırlamak" },
      ],
      examples: [
        {
          en: "I pack my bag the night before.",
          tr: "Çantamı bir gece önceden hazırlıyorum.",
        },
        {
          en: "Ali likes to pack this week.",
          tr: "Ali bu hafta paketlemek seviyor.",
        },
        {
          en: "The student should pack at home.",
          tr: "Öğrenci evde paketlemek için hazır olmalı.",
        },
        {
          en: "You like to pack with friends.",
          tr: "Sen arkadaşlarla paketlemek seversin.",
        },
        {
          en: "My friend should pack in the evening.",
          tr: "Arkadaşım akşam paketlemek için hazır olmalı.",
        },
      ],
    },
    {
      id: "1-78",
      en: "park",
      tr: "park etmek",
      verbType: "Main Verb",
      pronunciation: "park",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "park etmek" },
      ],
      examples: [
        {
          en: "We park the car near the station.",
          tr: "Arabayı istasyonun yakınına park ederiz.",
        },
        {
          en: "She needs to park this week.",
          tr: "O bu hafta park etmek zorunda.",
        },
        {
          en: "Sara wants to park at home.",
          tr: "Sara evde park etmek istiyor.",
        },
        {
          en: "The teacher needs to park with friends.",
          tr: "Öğretmen arkadaşlarla park etmek zorunda.",
        },
        {
          en: "I want to park in the evening.",
          tr: "Ben akşam park etmek istiyorum.",
        },
      ],
    },
    {
      id: "1-79",
      en: "pass",
      tr: "geçmek, uzatmak",
      verbType: "Main Verb",
      pronunciation: "pes",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "geçmek" },
        { partOfSpeech: "fiil", tr: "uzatmak" },
      ],
      examples: [
        {
          en: "Please pass the salt.",
          tr: "Lütfen tuzu uzat.",
        },
        {
          en: "Ayşe should pass every day.",
          tr: "Ayşe her gün geçmek için hazır olmalı.",
        },
        {
          en: "His dad likes to pass tonight.",
          tr: "Babası bu gece geçmek seviyor.",
        },
        {
          en: "We should pass at work.",
          tr: "Biz işte geçmek için hazır olmalı.",
        },
        {
          en: "My sister likes to pass in the room.",
          tr: "Kız kardeşim odada geçmek seviyor.",
        },
      ],
    },
    {
      id: "1-80",
      en: "point",
      tr: "göstermek, işaret etmek",
      verbType: "Main Verb",
      pronunciation: "poynt",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "göstermek" },
        { partOfSpeech: "fiil", tr: "işaret etmek" },
      ],
      examples: [
        {
          en: "He points to the map on the wall.",
          tr: "Duvardaki haritayı gösterir.",
        },
        {
          en: "Please point this week.",
          tr: "Lütfen bu hafta göstermek için çaba göster.",
        },
        {
          en: "Does my friend want to point at home?",
          tr: "Arkadaşım evde göstermek ister mi?",
        },
        {
          en: "Please point with friends.",
          tr: "Lütfen arkadaşlarla göstermek için çaba göster.",
        },
        {
          en: "Does the student want to point in the evening?",
          tr: "Öğrenci akşam göstermek ister mi?",
        },
      ],
    },
    {
      id: "1-81",
      en: "pray",
      tr: "dua etmek, yakarmak",
      verbType: "Main Verb",
      pronunciation: "prey",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "dua etmek" },
        { partOfSpeech: "fiil", tr: "yakarmak" },
      ],
      examples: [
        {
          en: "They pray before dinner.",
          tr: "Akşam yemeğinden önce dua ederler.",
        },
        {
          en: "She prays for her family every night.",
          tr: "Her gece ailesi için dua eder.",
        },
        {
          en: "I pray that the trip goes well.",
          tr: "Yolculuğun iyi geçmesini dilerim.",
        },
        {
          en: "He prayed for good weather.",
          tr: "Güzel hava için dua etti.",
        },
        {
          en: "People pray in many ways.",
          tr: "İnsanlar birçok şekilde dua eder.",
        },
      ],
    },
    {
      id: "1-82",
      en: "prefer",
      tr: "tercih etmek, seçmek, yeğlemek",
      verbType: "Main Verb",
      pronunciation: "priför",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "tercih etmek" },
        { partOfSpeech: "fiil", tr: "seçmek" },
        { partOfSpeech: "fiil", tr: "yeğlemek" },
      ],
      examples: [
        {
          en: "She prefers coffee without milk.",
          tr: "Sütsüz kahveyi tercih eder.",
        },
        {
          en: "Do we want to prefer every day?",
          tr: "Biz her gün tercih etmek ister miyiz?",
        },
        {
          en: "Please prefer tonight.",
          tr: "Lütfen bu gece tercih etmek için çaba göster.",
        },
        {
          en: "Does Ayşe want to prefer at work?",
          tr: "Ayşe işte tercih etmek ister mi?",
        },
        {
          en: "Please prefer in the room.",
          tr: "Lütfen odada tercih etmek için çaba göster.",
        },
      ],
    },
    {
      id: "1-83",
      en: "prepare",
      tr: "hazırlanmak",
      verbType: "Main Verb",
      pronunciation: "pripeır",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "hazırlanmak" },
      ],
      examples: [
        {
          en: "We prepare the slides for tomorrow.",
          tr: "Yarın için slaytları hazırlarız.",
        },
        {
          en: "Tom needs to prepare this week.",
          tr: "Tom bu hafta hazırlanmak zorunda.",
        },
        {
          en: "The girl wants to prepare at home.",
          tr: "Kız evde hazırlanmak istiyor.",
        },
        {
          en: "Kids need to prepare with friends.",
          tr: "Çocuklar arkadaşlarla hazırlanmak zorunda.",
        },
        {
          en: "He wants to prepare in the evening.",
          tr: "O akşam hazırlanmak istiyor.",
        },
      ],
    },
    {
      id: "1-84",
      en: "print",
      tr: "yazdırmak, basmak",
      verbType: "Main Verb",
      pronunciation: "print",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "yazdırmak" },
        { partOfSpeech: "fiil", tr: "basmak" },
      ],
      examples: [
        {
          en: "She prints the ticket at home.",
          tr: "Bileti evde yazdırır.",
        },
        {
          en: "The student should print every day.",
          tr: "Öğrenci her gün yazdırmak için hazır olmalı.",
        },
        {
          en: "You like to print tonight.",
          tr: "Sen bu gece yazdırmak seversin.",
        },
        {
          en: "My friend should print at work.",
          tr: "Arkadaşım işte yazdırmak için hazır olmalı.",
        },
        {
          en: "Ali likes to print in the room.",
          tr: "Ali odada yazdırmak seviyor.",
        },
      ],
    },
    {
      id: "1-85",
      en: "pull",
      tr: "çekmek",
      verbType: "Main Verb",
      pronunciation: "pul",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "çekmek" },
      ],
      examples: [
        {
          en: "Pull the door toward you.",
          tr: "Kapıyı kendine doğru çek.",
        },
        {
          en: "Please pull this week.",
          tr: "Lütfen bu hafta çekmek için çaba göster.",
        },
        {
          en: "Does my brother want to pull at home?",
          tr: "Erkek kardeşim evde çekmek ister mi?",
        },
        {
          en: "Please pull with friends.",
          tr: "Lütfen arkadaşlarla çekmek için çaba göster.",
        },
        {
          en: "Does her mom want to pull in the evening?",
          tr: "Annesi akşam çekmek ister mi?",
        },
      ],
    },
    {
      id: "1-86",
      en: "push",
      tr: "itmek",
      verbType: "Main Verb",
      pronunciation: "puş",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "itmek" },
      ],
      examples: [
        {
          en: "Push the button to start.",
          tr: "Başlamak için düğmeye it.",
        },
        {
          en: "Sara wants to push every day.",
          tr: "Sara her gün itmek istiyor.",
        },
        {
          en: "The teacher needs to push tonight.",
          tr: "Öğretmen bu gece itmek zorunda.",
        },
        {
          en: "I want to push at work.",
          tr: "Ben işte itmek istiyorum.",
        },
        {
          en: "She needs to push in the room.",
          tr: "O odada itmek zorunda.",
        },
      ],
    },
    {
      id: "1-87",
      en: "put",
      tr: "koymak, indirmek, atmak, yerleştirmek",
      verbType: "Main Verb",
      pronunciation: "put",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "koymak" },
        { partOfSpeech: "fiil", tr: "indirmek" },
        { partOfSpeech: "fiil", tr: "atmak" },
        { partOfSpeech: "fiil", tr: "yerleştirmek" },
      ],
      examples: [
        {
          en: "Put the keys in the bowl.",
          tr: "Anahtarları kaseye koy.",
        },
        {
          en: "His dad likes to put this week.",
          tr: "Babası bu hafta koymak seviyor.",
        },
        {
          en: "We should put at home.",
          tr: "Biz evde koymak için hazır olmalı.",
        },
        {
          en: "My sister likes to put with friends.",
          tr: "Kız kardeşim arkadaşlarla koymak seviyor.",
        },
        {
          en: "Ayşe should put in the evening.",
          tr: "Ayşe akşam koymak için hazır olmalı.",
        },
      ],
    },
    {
      id: "1-88",
      en: "receive",
      tr: "almak, teslim almak",
      verbType: "Main Verb",
      pronunciation: "risiiv",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "almak" },
        { partOfSpeech: "fiil", tr: "teslim almak" },
      ],
      examples: [
        {
          en: "I receive a confirmation message by email.",
          tr: "E-posta ile bir onay mesajı alırım.",
        },
        {
          en: "We need to receive this carefully before the deadline.",
          tr: "Son teslim tarihinden önce bunu dikkatlice almak gerekiyor.",
        },
        {
          en: "Do you usually receive in similar situations?",
          tr: "Benzer durumlarda genellikle almak ister misin?",
        },
        {
          en: "She always tries to receive at the right moment.",
          tr: "Doğru zamanda almak için her zaman çaba gösterir.",
        },
        {
          en: "It is important to receive clearly when working in a team.",
          tr: "Bir takımda çalışırken açıkça almak önemlidir.",
        },
      ],
    },
    {
      id: "1-89",
      en: "record",
      tr: "kaydetmek",
      verbType: "Main Verb",
      pronunciation: "rikoord",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "kaydetmek" },
      ],
      examples: [
        {
          en: "We record the lecture for later review.",
          tr: "Dersi daha sonra tekrarlamak için kaydederiz.",
        },
        {
          en: "We need to record this carefully before the deadline.",
          tr: "Son teslim tarihinden önce bunu dikkatlice kaydetmek gerekiyor.",
        },
        {
          en: "Do you usually record in similar situations?",
          tr: "Benzer durumlarda genellikle kaydetmek ister misin?",
        },
        {
          en: "She always tries to record at the right moment.",
          tr: "Doğru zamanda kaydetmek için her zaman çaba gösterir.",
        },
        {
          en: "It is important to record clearly when working in a team.",
          tr: "Bir takımda çalışırken açıkça kaydetmek önemlidir.",
        },
      ],
    },
    {
      id: "1-90",
      en: "refer",
      tr: "bahsetmek (refer to), yönlendirmek (birine)",
      verbType: "Main Verb",
      pronunciation: "rifır",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "bahsetmek (refer to)" },
        { partOfSpeech: "fiil", tr: "yönlendirmek (birine)" },
      ],
      examples: [
        {
          en: "He often refers to his childhood in his books.",
          tr: "Kitaplarında sık sık çocukluğundan bahseder.",
        },
        {
          en: "Who are you referring to?",
          tr: "Kimden bahsediyorsun?",
        },
        {
          en: "This word refers to a type of bird.",
          tr: "Bu kelime bir kuş türünü ifade ediyor.",
        },
        {
          en: "The doctor referred me to a specialist.",
          tr: "Doktor beni bir uzmana yönlendirdi.",
        },
        {
          en: "Please refer to page 12 for more information.",
          tr: "Daha fazla bilgi için lütfen 12. sayfaya bakın.",
        },
      ],
    },
    {
      id: "1-91",
      en: "rent",
      tr: "kiralamak",
      verbType: "Main Verb",
      pronunciation: "rent",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "kiralamak" },
      ],
      examples: [
        {
          en: "They rent a car for the weekend trip.",
          tr: "Hafta sonu gezisi için araba kiralarlar.",
        },
        {
          en: "We need to rent this carefully before the deadline.",
          tr: "Son teslim tarihinden önce bunu dikkatlice kiralamak gerekiyor.",
        },
        {
          en: "Do you usually rent in similar situations?",
          tr: "Benzer durumlarda genellikle kiralamak ister misin?",
        },
        {
          en: "She always tries to rent at the right moment.",
          tr: "Doğru zamanda kiralamak için her zaman çaba gösterir.",
        },
        {
          en: "It is important to rent clearly when working in a team.",
          tr: "Bir takımda çalışırken açıkça kiralamak önemlidir.",
        },
      ],
    },
    {
      id: "1-92",
      en: "repair",
      tr: "tamir etmek",
      verbType: "Main Verb",
      pronunciation: "ripeır",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "tamir etmek" },
      ],
      examples: [
        {
          en: "The mechanic repairs the broken engine.",
          tr: "Tamirci bozuk motoru tamir ediyor.",
        },
        {
          en: "We need to repair this carefully before the deadline.",
          tr: "Son teslim tarihinden önce bunu dikkatlice tamir etmek gerekiyor.",
        },
        {
          en: "Do you usually repair in similar situations?",
          tr: "Benzer durumlarda genellikle tamir etmek ister misin?",
        },
        {
          en: "She always tries to repair at the right moment.",
          tr: "Doğru zamanda tamir etmek için her zaman çaba gösterir.",
        },
        {
          en: "It is important to repair clearly when working in a team.",
          tr: "Bir takımda çalışırken açıkça tamir etmek önemlidir.",
        },
      ],
    },
    {
      id: "1-93",
      en: "repeat",
      tr: "tekrar etmek",
      verbType: "Main Verb",
      pronunciation: "ripiit",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "tekrar etmek" },
      ],
      examples: [
        {
          en: "Please repeat the address slowly.",
          tr: "Lütfen adresi yavaşça tekrar et.",
        },
        {
          en: "We need to repeat this carefully before the deadline.",
          tr: "Son teslim tarihinden önce bunu dikkatlice tekrar etmek gerekiyor.",
        },
        {
          en: "Do you usually repeat in similar situations?",
          tr: "Benzer durumlarda genellikle tekrar etmek ister misin?",
        },
        {
          en: "She always tries to repeat at the right moment.",
          tr: "Doğru zamanda tekrar etmek için her zaman çaba gösterir.",
        },
        {
          en: "It is important to repeat clearly when working in a team.",
          tr: "Bir takımda çalışırken açıkça tekrar etmek önemlidir.",
        },
      ],
    },
    {
      id: "1-94",
      en: "return",
      tr: "dönmek, geri gelmek",
      verbType: "Main Verb",
      pronunciation: "ritörn",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "dönmek" },
        { partOfSpeech: "fiil", tr: "geri gelmek" },
      ],
      examples: [
        {
          en: "They return home before dark.",
          tr: "Karanlık basmadan eve dönerler.",
        },
        {
          en: "Ayşe wants to return every day.",
          tr: "Ayşe her gün dönmek istiyor.",
        },
        {
          en: "His dad needs to return tonight.",
          tr: "Babası bu gece dönmek zorunda.",
        },
        {
          en: "We want to return at work.",
          tr: "Biz işte dönmek istiyoruz.",
        },
        {
          en: "My sister needs to return in the room.",
          tr: "Kız kardeşim odada dönmek zorunda.",
        },
      ],
    },
    {
      id: "1-95",
      en: "roast",
      tr: "fırında kızartmak, kavurmak",
      verbType: "Main Verb",
      pronunciation: "roust",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "fırında kızartmak" },
        { partOfSpeech: "fiil", tr: "kavurmak" },
      ],
      examples: [
        {
          en: "We roast a chicken every Sunday.",
          tr: "Her pazar fırında tavuk kızartırız.",
        },
        {
          en: "She roasted the potatoes with garlic.",
          tr: "Patatesleri sarımsakla fırında kızarttı.",
        },
        {
          en: "They roast their own coffee beans.",
          tr: "Kahve çekirdeklerini kendileri kavuruyorlar.",
        },
        {
          en: "Roast the vegetables for thirty minutes.",
          tr: "Sebzeleri otuz dakika fırında pişir.",
        },
        {
          en: "The smell of roasting chestnuts filled the street.",
          tr: "Kestane kebap kokusu sokağı sardı.",
        },
      ],
    },
    {
      id: "1-96",
      en: "save",
      tr: "kaydetmek, biriktirmek",
      verbType: "Main Verb",
      pronunciation: "seyv",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "kaydetmek" },
        { partOfSpeech: "fiil", tr: "biriktirmek" },
      ],
      examples: [
        {
          en: "She saves money every month.",
          tr: "Her ay para biriktiriyor.",
        },
        {
          en: "The boy needs to save this week.",
          tr: "Çocuk bu hafta kaydetmek zorunda.",
        },
        {
          en: "Her mom wants to save at home.",
          tr: "Annesi evde kaydetmek istiyor.",
        },
        {
          en: "They need to save with friends.",
          tr: "Onlar arkadaşlarla kaydetmek zorunda.",
        },
        {
          en: "My brother wants to save in the evening.",
          tr: "Erkek kardeşim akşam kaydetmek istiyor.",
        },
      ],
    },
    {
      id: "1-97",
      en: "seem",
      tr: "görünmek, gibi gelmek",
      verbType: "Main Verb",
      pronunciation: "siim",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "görünmek, gibi gelmek" },
      ],
      examples: [
        {
          en: "You seem happy today.",
          tr: "Bugün mutlu görünüyorsun.",
        },
        {
          en: "It seems like a good idea.",
          tr: "İyi bir fikir gibi görünüyor.",
        },
        {
          en: "She seems to know everyone here.",
          tr: "Buradaki herkesi tanıyor gibi.",
        },
        {
          en: "There seems to be a problem with my phone.",
          tr: "Telefonumda bir sorun var gibi.",
        },
        {
          en: "He didn't seem very interested.",
          tr: "Pek ilgili görünmüyordu.",
        },
      ],
    },
    {
      id: "1-98",
      en: "sell",
      tr: "satmak",
      verbType: "Main Verb",
      pronunciation: "sel",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "satmak" },
      ],
      examples: [
        {
          en: "They sell handmade soap at the market.",
          tr: "Pazarda el yapımı sabun satarlar.",
        },
        {
          en: "You like to sell this week.",
          tr: "Sen bu hafta satmak seversin.",
        },
        {
          en: "My friend should sell at home.",
          tr: "Arkadaşım evde satmak için hazır olmalı.",
        },
        {
          en: "Ali likes to sell with friends.",
          tr: "Ali arkadaşlarla satmak seviyor.",
        },
        {
          en: "The student should sell in the evening.",
          tr: "Öğrenci akşam satmak için hazır olmalı.",
        },
      ],
    },
    {
      id: "1-99",
      en: "serve",
      tr: "hizmet etmek, servis yapmak",
      verbType: "Main Verb",
      pronunciation: "sörv",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "hizmet etmek" },
        { partOfSpeech: "fiil", tr: "servis yapmak" },
      ],
      examples: [
        {
          en: "Edge nodes serve static pages fast.",
          tr: "Uç düğümler statik sayfaları hızlı sunar.",
        },
        {
          en: "We need to serve this carefully before the deadline.",
          tr: "Son teslim tarihinden önce bunu dikkatlice hizmet etmek gerekiyor.",
        },
        {
          en: "Do you usually serve in similar situations?",
          tr: "Benzer durumlarda genellikle hizmet etmek ister misin?",
        },
        {
          en: "She always tries to serve at the right moment.",
          tr: "Doğru zamanda hizmet etmek için her zaman çaba gösterir.",
        },
        {
          en: "It is important to serve clearly when working in a team.",
          tr: "Bir takımda çalışırken açıkça hizmet etmek önemlidir.",
        },
      ],
    },
    {
      id: "1-100",
      en: "share",
      tr: "paylaşmak",
      verbType: "Main Verb",
      pronunciation: "şeır",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "paylaşmak" },
      ],
      examples: [
        {
          en: "We share snacks during the break.",
          tr: "Molada atıştırmalıkları paylaşırız.",
        },
        {
          en: "We should share every day.",
          tr: "Biz her gün paylaşmak için hazır olmalı.",
        },
        {
          en: "My sister likes to share tonight.",
          tr: "Kız kardeşim bu gece paylaşmak seviyor.",
        },
        {
          en: "Ayşe should share at work.",
          tr: "Ayşe işte paylaşmak için hazır olmalı.",
        },
        {
          en: "His dad likes to share in the room.",
          tr: "Babası odada paylaşmak seviyor.",
        },
      ],
    },
    {
      id: "1-101",
      en: "shout",
      tr: "bağırmak",
      verbType: "Main Verb",
      pronunciation: "şavt",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "bağırmak" },
      ],
      examples: [
        {
          en: "Fans shout loudly after the goal.",
          tr: "Taraftarlar golden sonra yüksek sesle bağırır.",
        },
        {
          en: "We need to shout this carefully before the deadline.",
          tr: "Son teslim tarihinden önce bunu dikkatlice bağırmak gerekiyor.",
        },
        {
          en: "Do you usually shout in similar situations?",
          tr: "Benzer durumlarda genellikle bağırmak ister misin?",
        },
        {
          en: "She always tries to shout at the right moment.",
          tr: "Doğru zamanda bağırmak için her zaman çaba gösterir.",
        },
        {
          en: "It is important to shout clearly when working in a team.",
          tr: "Bir takımda çalışırken açıkça bağırmak önemlidir.",
        },
      ],
    },
    {
      id: "1-102",
      en: "shut",
      tr: "kapatmak",
      verbType: "Main Verb",
      pronunciation: "şat",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "kapatmak" },
      ],
      examples: [
        {
          en: "Please shut the window quietly.",
          tr: "Lütfen pencereyi sessizce kapat.",
        },
        {
          en: "They like to shut this week.",
          tr: "Onlar bu hafta kapatmak severler.",
        },
        {
          en: "My brother should shut at home.",
          tr: "Erkek kardeşim evde kapatmak için hazır olmalı.",
        },
        {
          en: "The boy likes to shut with friends.",
          tr: "Çocuk arkadaşlarla kapatmak seviyor.",
        },
        {
          en: "Her mom should shut in the evening.",
          tr: "Annesi akşam kapatmak için hazır olmalı.",
        },
      ],
    },
    {
      id: "1-103",
      en: "snow",
      tr: "snow",
      verbType: "Main Verb",
      pronunciation: "snow",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "snow" },
      ],
      examples: [
        {
          en: "They often snow in daily practice.",
          tr: "Günlük pratikte sık sık snow eylemini yaparlar.",
        },
        {
          en: "She snowed carefully yesterday.",
          tr: "Dün dikkatli bir şekilde snow işlemini gerçekleştirdi.",
        },
        {
          en: "He snows whenever it is needed.",
          tr: "Gerektiğinde her zaman snow konusunda adım atar.",
        },
        {
          en: "We should learn how to snow well.",
          tr: "İyi bir şekilde snow yöntemini öğrenmeliyiz.",
        },
        {
          en: "People snow more with experience.",
          tr: "İnsanlar deneyim kazandıkça daha iyi snow.",
        },
      ],
    },
    {
      id: "1-104",
      en: "spell",
      tr: "hecelemek, harflerini söylemek",
      verbType: "Main Verb",
      pronunciation: "spel",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "hecelemek" },
        { partOfSpeech: "fiil", tr: "harflerini söylemek" },
      ],
      examples: [
        {
          en: "He spells his surname carefully.",
          tr: "Soyadını dikkatle heceler.",
        },
        {
          en: "Does Ayşe want to spell every day?",
          tr: "Ayşe her gün hecelemek ister mi?",
        },
        {
          en: "Please spell tonight.",
          tr: "Lütfen bu gece hecelemek için çaba göster.",
        },
        {
          en: "Do we want to spell at work?",
          tr: "Biz işte hecelemek ister miyiz?",
        },
        {
          en: "Please spell in the room.",
          tr: "Lütfen odada hecelemek için çaba göster.",
        },
      ],
    },
    {
      id: "1-105",
      en: "spend",
      tr: "harcamak, zaman geçirmek",
      verbType: "Main Verb",
      pronunciation: "spend",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "harcamak" },
        { partOfSpeech: "fiil", tr: "zaman geçirmek" },
      ],
      examples: [
        {
          en: "I spend weekends with my family.",
          tr: "Hafta sonlarını ailemle geçiririm.",
        },
        {
          en: "Kids need to spend this week.",
          tr: "Çocuklar bu hafta harcamak zorunda.",
        },
        {
          en: "He wants to spend at home.",
          tr: "O evde harcamak istiyor.",
        },
        {
          en: "Tom needs to spend with friends.",
          tr: "Tom arkadaşlarla harcamak zorunda.",
        },
        {
          en: "The girl wants to spend in the evening.",
          tr: "Kız akşam harcamak istiyor.",
        },
      ],
    },
    {
      id: "1-106",
      en: "stand",
      tr: "ayakta durmak, katlanmak",
      verbType: "Main Verb",
      pronunciation: "stend",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "ayakta durmak" },
        { partOfSpeech: "fiil", tr: "katlanmak" },
      ],
      examples: [
        {
          en: "We stand in line for tickets.",
          tr: "Bilet için sırada bekleriz.",
        },
        {
          en: "My friend should stand every day.",
          tr: "Arkadaşım her gün ayakta durmak için hazır olmalı.",
        },
        {
          en: "Ali likes to stand tonight.",
          tr: "Ali bu gece ayakta durmak seviyor.",
        },
        {
          en: "The student should stand at work.",
          tr: "Öğrenci işte ayakta durmak için hazır olmalı.",
        },
        {
          en: "You like to stand in the room.",
          tr: "Sen odada ayakta durmak seversin.",
        },
      ],
    },
    {
      id: "1-107",
      en: "steal",
      tr: "çalmak",
      verbType: "Main Verb",
      pronunciation: "stiil",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "çalmak" },
      ],
      examples: [
        {
          en: "Thieves steal bicycles from unlocked yards.",
          tr: "Hırsızlar kilitlenmemiş bahçelerden bisiklet çalar.",
        },
        {
          en: "We need to steal this carefully before the deadline.",
          tr: "Son teslim tarihinden önce bunu dikkatlice çalmak gerekiyor.",
        },
        {
          en: "Do you usually steal in similar situations?",
          tr: "Benzer durumlarda genellikle çalmak ister misin?",
        },
        {
          en: "She always tries to steal at the right moment.",
          tr: "Doğru zamanda çalmak için her zaman çaba gösterir.",
        },
        {
          en: "It is important to steal clearly when working in a team.",
          tr: "Bir takımda çalışırken açıkça çalmak önemlidir.",
        },
      ],
    },
    {
      id: "1-108",
      en: "storm",
      tr: "fırtına gibi çıkıp gitmek, basmak (bir yeri)",
      verbType: "Main Verb",
      pronunciation: "stoorm",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "fırtına gibi çıkıp gitmek" },
        { partOfSpeech: "fiil", tr: "basmak (bir yeri)" },
      ],
      examples: [
        {
          en: "She stormed out of the room.",
          tr: "Odadan öfkeyle çıkıp gitti.",
        },
        {
          en: "He stormed into the office and started shouting.",
          tr: "Ofise daldı ve bağırmaya başladı.",
        },
        {
          en: "Police stormed the building at dawn.",
          tr: "Polis şafak vakti binaya baskın yaptı.",
        },
        {
          en: "Don't storm off — let's talk about it.",
          tr: "Hemen çekip gitme, bunu konuşalım.",
        },
        {
          en: "The fans stormed onto the field after the match.",
          tr: "Taraftarlar maçtan sonra sahaya akın etti.",
        },
      ],
    },
    {
      id: "1-109",
      en: "surf",
      tr: "sörf yapmak, (internette) gezinmek",
      verbType: "Main Verb",
      pronunciation: "sörf",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "sörf yapmak" },
        { partOfSpeech: "fiil", tr: "(internette) gezinmek" },
      ],
      examples: [
        {
          en: "We surfed every morning on holiday.",
          tr: "Tatilde her sabah sörf yaptık.",
        },
        {
          en: "He likes to surf the internet before bed.",
          tr: "Yatmadan önce internette gezinmeyi seviyor.",
        },
        {
          en: "Can you teach me how to surf?",
          tr: "Bana sörf yapmayı öğretir misin?",
        },
        {
          en: "She surfed the web for cheap flights.",
          tr: "Ucuz uçuşlar için internette dolaştı.",
        },
        {
          en: "The waves are too small to surf today.",
          tr: "Bugün dalgalar sörf için çok küçük.",
        },
      ],
    },
    {
      id: "1-110",
      en: "telephone",
      tr: "telephone",
      verbType: "Main Verb",
      pronunciation: "telephone",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "telephone" },
      ],
      examples: [
        {
          en: "They often telephone in daily practice.",
          tr: "Günlük pratikte sık sık telephone eylemini yaparlar.",
        },
        {
          en: "She telephoned carefully yesterday.",
          tr: "Dün dikkatli bir şekilde telephone işlemini gerçekleştirdi.",
        },
        {
          en: "He telephones whenever it is needed.",
          tr: "Gerektiğinde her zaman telephone konusunda adım atar.",
        },
        {
          en: "We should learn how to telephone well.",
          tr: "İyi bir şekilde telephone yöntemini öğrenmeliyiz.",
        },
        {
          en: "People telephone more with experience.",
          tr: "İnsanlar deneyim kazandıkça daha iyi telephone.",
        },
      ],
    },
    {
      id: "1-111",
      en: "text",
      tr: "mesaj atmak",
      verbType: "Main Verb",
      pronunciation: "tekst",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "mesaj atmak" },
      ],
      examples: [
        {
          en: "Text me when you get home.",
          tr: "Eve varınca bana mesaj at.",
        },
        {
          en: "She texted her friend during the lesson.",
          tr: "Ders sırasında arkadaşına mesaj attı.",
        },
        {
          en: "I'll text you the address.",
          tr: "Adresi sana mesajla gönderirim.",
        },
        {
          en: "Don't text while you're driving!",
          tr: "Araba kullanırken mesaj yazma!",
        },
        {
          en: "He texts his mom every day.",
          tr: "Annesine her gün mesaj atıyor.",
        },
      ],
    },
    {
      id: "1-112",
      en: "thank",
      tr: "teşekkür etmek",
      verbType: "Main Verb",
      pronunciation: "tenk",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "teşekkür etmek" },
      ],
      examples: [
        {
          en: "I thank the team for their help.",
          tr: "Yardımları için ekibe teşekkür ederim.",
        },
        {
          en: "They need to thank this week.",
          tr: "Onlar bu hafta teşekkür etmek zorunda.",
        },
        {
          en: "My brother wants to thank at home.",
          tr: "Erkek kardeşim evde teşekkür etmek istiyor.",
        },
        {
          en: "The boy needs to thank with friends.",
          tr: "Çocuk arkadaşlarla teşekkür etmek zorunda.",
        },
        {
          en: "Her mom wants to thank in the evening.",
          tr: "Annesi akşam teşekkür etmek istiyor.",
        },
      ],
    },
    {
      id: "1-113",
      en: "throw",
      tr: "atmak, fırlatmak",
      verbType: "Main Verb",
      pronunciation: "trov",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "atmak" },
        { partOfSpeech: "fiil", tr: "fırlatmak" },
      ],
      examples: [
        {
          en: "The dog throws the stick away.",
          tr: "Köpek sopayı uzağa fırlatır.",
        },
        {
          en: "Please throw this week.",
          tr: "Lütfen bu hafta atmak için çaba göster.",
        },
        {
          en: "Do we want to throw at home?",
          tr: "Biz evde atmak ister miyiz?",
        },
        {
          en: "Please throw with friends.",
          tr: "Lütfen arkadaşlarla atmak için çaba göster.",
        },
        {
          en: "Does Ayşe want to throw in the evening?",
          tr: "Ayşe akşam atmak ister mi?",
        },
      ],
    },
    {
      id: "1-114",
      en: "try",
      tr: "denemek",
      verbType: "Main Verb",
      pronunciation: "tray",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "denemek" },
      ],
      examples: [
        {
          en: "I try the soup before adding salt.",
          tr: "Tuz eklemeden önce çorbanın tadına bakarım.",
        },
        {
          en: "She needs to try this week.",
          tr: "O bu hafta denemek zorunda.",
        },
        {
          en: "Sara wants to try at home.",
          tr: "Sara evde denemek istiyor.",
        },
        {
          en: "The teacher needs to try with friends.",
          tr: "Öğretmen arkadaşlarla denemek zorunda.",
        },
        {
          en: "I want to try in the evening.",
          tr: "Ben akşam denemek istiyorum.",
        },
      ],
    },
    {
      id: "1-115",
      en: "turn",
      tr: "dönmek, çevirmek",
      verbType: "Main Verb",
      pronunciation: "törn",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "dönmek" },
        { partOfSpeech: "fiil", tr: "çevirmek" },
      ],
      examples: [
        {
          en: "Turn right after the traffic lights.",
          tr: "Trafik ışıklarından sonra sağa dön.",
        },
        {
          en: "Ayşe should turn every day.",
          tr: "Ayşe her gün dönmek için hazır olmalı.",
        },
        {
          en: "His dad likes to turn tonight.",
          tr: "Babası bu gece dönmek seviyor.",
        },
        {
          en: "We should turn at work.",
          tr: "Biz işte dönmek için hazır olmalı.",
        },
        {
          en: "My sister likes to turn in the room.",
          tr: "Kız kardeşim odada dönmek seviyor.",
        },
      ],
    },
    {
      id: "1-116",
      en: "win",
      tr: "kazanmak",
      verbType: "Main Verb",
      pronunciation: "vin",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "kazanmak" },
      ],
      examples: [
        {
          en: "Our team wins the local tournament.",
          tr: "Takımımız yerel turnuvayı kazanır.",
        },
        {
          en: "The student should win every day.",
          tr: "Öğrenci her gün kazanmak için hazır olmalı.",
        },
        {
          en: "You like to win tonight.",
          tr: "Sen bu gece kazanmak seversin.",
        },
        {
          en: "My friend should win at work.",
          tr: "Arkadaşım işte kazanmak için hazır olmalı.",
        },
        {
          en: "Ali likes to win in the room.",
          tr: "Ali odada kazanmak seviyor.",
        },
      ],
    },
    {
      id: "1-117",
      en: "wish",
      tr: "dilemek, keşke … olsa",
      verbType: "Main Verb",
      pronunciation: "wiş",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "dilemek" },
        { partOfSpeech: "fiil", tr: "keşke … olsa" },
      ],
      examples: [
        {
          en: "I wish I could speak French.",
          tr: "Keşke Fransızca konuşabilsem.",
        },
        {
          en: "We wish you a happy birthday!",
          tr: "Mutlu yıllar dileriz!",
        },
        {
          en: "She wished him good luck before the exam.",
          tr: "Sınavdan önce ona iyi şanslar diledi.",
        },
        {
          en: "I wish it would stop raining.",
          tr: "Keşke yağmur dursa.",
        },
        {
          en: "Close your eyes and make a wish.",
          tr: "Gözlerini kapat ve bir dilek tut.",
        },
      ],
    },
    {
      id: "1-118",
      en: "worry",
      tr: "endişelenmek",
      verbType: "Main Verb",
      pronunciation: "vari",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "endişelenmek" },
      ],
      examples: [
        {
          en: "Parents worry when trains are late.",
          tr: "Trenler geciktiğinde aileler endişelenir.",
        },
        {
          en: "We need to worry this carefully before the deadline.",
          tr: "Son teslim tarihinden önce bunu dikkatlice endişelenmek gerekiyor.",
        },
        {
          en: "Do you usually worry in similar situations?",
          tr: "Benzer durumlarda genellikle endişelenmek ister misin?",
        },
        {
          en: "She always tries to worry at the right moment.",
          tr: "Doğru zamanda endişelenmek için her zaman çaba gösterir.",
        },
        {
          en: "It is important to worry clearly when working in a team.",
          tr: "Bir takımda çalışırken açıkça endişelenmek önemlidir.",
        },
      ],
    },
    {
      id: "1-119",
      en: "clone",
      tr: "klonlamak, kopyasını üretmek, birebir kopyalamak",
      verbType: "Main Verb",
      pronunciation: "kloon",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "klonlamak, kopyasını üretmek" },
        { partOfSpeech: "fiil", tr: "birebir kopyalamak" },
      ],
      examples: [
        {
          en: "Scientists cloned a sheep.",
          tr: "Bilim insanları bir koyunu klonladı.",
        },
        {
          en: "Can they clone animals now?",
          tr: "Artık hayvanları klonlayabiliyorlar mı?",
        },
        {
          en: "He cloned his phone's data to a new phone.",
          tr: "Telefonunun verilerini yeni telefona kopyaladı.",
        },
        {
          en: "Some people want to clone their pets.",
          tr: "Bazı insanlar evcil hayvanlarını klonlamak istiyor.",
        },
        {
          en: "You can clone the file easily.",
          tr: "Dosyayı kolayca kopyalayabilirsin.",
        },
      ],
    },
    {
      id: "1-120",
      en: "email",
      tr: "e-posta göndermek, e-postayla iletmek",
      verbType: "Main Verb",
      pronunciation: "iimeyl",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "e-posta göndermek" },
        { partOfSpeech: "fiil", tr: "e-postayla iletmek" },
      ],
      examples: [
        {
          en: "I will email you the photos.",
          tr: "Fotoğrafları sana e-postayla göndereceğim.",
        },
        {
          en: "Please email me tomorrow.",
          tr: "Lütfen yarın bana e-posta at.",
        },
        {
          en: "She emailed her teacher a question.",
          tr: "Öğretmenine bir soru e-postaladı.",
        },
        {
          en: "Can you email the file to me?",
          tr: "Dosyayı bana e-postayla gönderebilir misin?",
        },
        {
          en: "He emails his family every week.",
          tr: "Ailesine her hafta e-posta gönderir.",
        },
      ],
    },
    {
      id: "1-121",
      en: "bank",
      tr: "(paranı) bankaya yatırmak, bankada hesabı olmak",
      verbType: "Main Verb",
      pronunciation: "benk",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "(paranı) bankaya yatırmak" },
        { partOfSpeech: "fiil", tr: "bankada hesabı olmak" },
      ],
      examples: [
        {
          en: "I bank my money every Friday.",
          tr: "Paramı her cuma bankaya yatırırım.",
        },
        {
          en: "Who do you bank with?",
          tr: "Hangi bankayla çalışıyorsun?",
        },
        {
          en: "She banks with a local bank.",
          tr: "Yerel bir bankada hesabı var.",
        },
        {
          en: "He banked the money from his job.",
          tr: "İşinden aldığı parayı bankaya yatırdı.",
        },
        {
          en: "Don't bank on it.",
          tr: "Buna pek güvenme.",
        },
      ],
    },
    {
      id: "1-122",
      en: "tidy",
      tr: "toplamak, düzenlemek, derleyip toplamak",
      verbType: "Main Verb",
      pronunciation: "taydi",
      partOfSpeech: ["fiil"],
      meanings: [
        { partOfSpeech: "fiil", tr: "toplamak, düzenlemek, derleyip toplamak" },
      ],
      examples: [
        {
          en: "Please tidy your room.",
          tr: "Lütfen odanı topla.",
        },
        {
          en: "I tidy the kitchen after dinner.",
          tr: "Akşam yemeğinden sonra mutfağı toplarım.",
        },
        {
          en: "She tidied her desk before work.",
          tr: "İşten önce masasını düzenledi.",
        },
        {
          en: "Can you help me tidy the house?",
          tr: "Evi toplamama yardım eder misin?",
        },
        {
          en: "He never tidies his things.",
          tr: "Eşyalarını hiç toplamaz.",
        },
      ],
    },
  ],
};
