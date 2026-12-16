import type { VocabularyCategory } from "@/data/vocabulary/types";

export const vocabularyCategory1: VocabularyCategory = {
  id: "1",
  title: "Selamlaşma ve Temel İfadeler",
  words: [
    {
      id: "1-1",
      en: "Hello",
      tr: "Merhaba, selam",
      partOfSpeech: ["ünlem", "isim"],
      examples: [
        {
          en: "Hello, how are you?",
          tr: "Merhaba, nasılsın?",
        },
      ],
    },
    {
      id: "1-2",
      en: "Hi",
      tr: "Merhaba, selam",
      partOfSpeech: ["ünlem"],
      examples: [
        {
          en: "Hi, my name is Anna and I'll be your guide today.",
          tr: "Merhaba, adım Anna ve bugün rehberiniz ben olacağım.",
        },
      ],
    },
    {
      id: "1-3",
      en: "Good morning",
      tr: "Günaydın",
      partOfSpeech: ["kalıp"],
      examples: [
        {
          en: "Good morning! Did you sleep well?",
          tr: "Günaydın! İyi uyudun mu?",
        },
      ],
    },
    {
      id: "1-4",
      en: "Good afternoon",
      tr: "Tünaydın, iyi günler",
      partOfSpeech: ["kalıp"],
      examples: [
        {
          en: "Good afternoon, how can I help you?",
          tr: "İyi günler, size nasıl yardımcı olabilirim?",
        },
      ],
    },
    {
      id: "1-5",
      en: "Good evening",
      tr: "İyi akşamlar",
      partOfSpeech: ["kalıp"],
      examples: [
        {
          en: "Good evening, everyone. Welcome to the show.",
          tr: "Herkese iyi akşamlar. Programa hoş geldiniz.",
        },
      ],
    },
    {
      id: "1-6",
      en: "Good night",
      tr: "İyi geceler",
      partOfSpeech: ["kalıp"],
      examples: [
        {
          en: "Good night, Mum. See you in the morning.",
          tr: "İyi geceler anne. Sabah görüşürüz.",
        },
      ],
    },
    {
      id: "1-7",
      en: "Bye",
      tr: "Hoşça kal, görüşürüz",
      partOfSpeech: ["ünlem"],
      meanings: [
        { partOfSpeech: "ünlem", tr: "Hoşça kal, güle güle, görüşürüz" },
      ],
      examples: [
        {
          en: "Bye, see you tomorrow!",
          tr: "Hoşça kal, yarın görüşürüz!",
        },
      ],
    },
    {
      id: "1-8",
      en: "Bye-bye",
      tr: "Hoşça kal, bay bay",
      partOfSpeech: ["ünlem"],
      meanings: [
        { partOfSpeech: "ünlem", tr: "Hoşça kal, güle güle, bay bay" },
      ],
      examples: [
        {
          en: "The little girl waved and said bye-bye to her grandparents.",
          tr: "Küçük kız el sallayıp büyükannesiyle büyükbabasına bay bay dedi.",
        },
      ],
    },
    {
      id: "1-9",
      en: "Goodbye",
      tr: "Hoşça kal, güle güle",
      partOfSpeech: ["ünlem", "isim"],
      meanings: [
        { partOfSpeech: "ünlem", tr: "hoşça kal, güle güle, elveda" },
        { partOfSpeech: "isim", tr: "veda, vedalaşma" },
      ],
      examples: [
        {
          en: "Goodbye, Mum! See you after school.",
          tr: "Hoşça kal anne! Okuldan sonra görüşürüz.",
        },
      ],
    },
    {
      id: "1-10",
      en: "Good-bye",
      tr: "Hoşça kal, güle güle",
      partOfSpeech: ["ünlem", "isim"],
      meanings: [
        {
          partOfSpeech: "ünlem",
          tr: "Hoşça kal, güle güle, Allah'a ısmarladık",
        },
        { partOfSpeech: "isim", tr: "veda" },
      ],
      examples: [
        {
          en: "Good-bye, see you next week!",
          tr: "Hoşça kal, haftaya görüşürüz!",
        },
      ],
    },
    {
      id: "1-11",
      en: "Welcome",
      tr: "Hoş geldin, hoş geldiniz",
      partOfSpeech: ["ünlem", "fiil", "sıfat"],
      meanings: [
        { partOfSpeech: "ünlem", tr: "hoş geldin, hoş geldiniz" },
        {
          partOfSpeech: "fiil",
          tr: "karşılamak; memnuniyetle karşılamak, hoş karşılamak",
        },
        {
          partOfSpeech: "sıfat",
          tr: "hoş karşılanan, memnuniyet verici; (you're welcome) rica ederim, bir şey değil",
        },
      ],
      examples: [
        {
          en: "Welcome to our home!",
          tr: "Evimize hoş geldiniz!",
        },
      ],
    },
    {
      id: "1-12",
      en: "Dear",
      tr: "Sevgili, değerli",
      partOfSpeech: ["sıfat", "isim", "ünlem"],
      meanings: [
        {
          partOfSpeech: "sıfat",
          tr: "sevgili, aziz, değerli; (mektupta) sayın; pahalı",
        },
        { partOfSpeech: "isim", tr: "canım, sevgilim (hitap)" },
        { partOfSpeech: "ünlem", tr: "(oh dear) eyvah, aman" },
      ],
      examples: [
        {
          en: "Dear Emma, thank you for your letter.",
          tr: "Sevgili Emma, mektubun için teşekkür ederim.",
        },
      ],
    },
    {
      id: "1-13",
      en: "Mr.",
      tr: "Bay",
      partOfSpeech: ["isim"],
      examples: [
        {
          en: "Mr. Brown is our new English teacher.",
          tr: "Bay Brown yeni İngilizce öğretmenimiz.",
        },
      ],
    },
    {
      id: "1-14",
      en: "Mrs.",
      tr: "Bayan",
      partOfSpeech: ["isim"],
      examples: [
        {
          en: "Mrs. Green lives next door.",
          tr: "Bayan Green yan evde oturuyor.",
        },
      ],
    },
    {
      id: "1-15",
      en: "Please",
      tr: "Lütfen",
      partOfSpeech: ["ünlem", "fiil"],
      meanings: [
        { partOfSpeech: "ünlem", tr: "lütfen" },
        {
          partOfSpeech: "fiil",
          tr: "memnun etmek, hoşnut etmek; (as you please) istemek, dilemek",
        },
      ],
      examples: [
        {
          en: "Please read the instructions carefully.",
          tr: "Lütfen talimatları dikkatle okuyun.",
        },
      ],
    },
    {
      id: "1-16",
      en: "Thanks",
      tr: "Teşekkürler, sağ ol",
      partOfSpeech: ["ünlem", "isim"],
      meanings: [
        { partOfSpeech: "ünlem", tr: "teşekkürler, sağ ol" },
        { partOfSpeech: "isim", tr: "teşekkür, şükran" },
      ],
      examples: [
        {
          en: "Thanks for the lovely gift!",
          tr: "Güzel hediye için teşekkürler!",
        },
      ],
    },
    {
      id: "1-17",
      en: "Thank you",
      tr: "Teşekkür ederim",
      partOfSpeech: ["kalıp"],
      examples: [
        {
          en: "Thank you for your help.",
          tr: "Yardımın için teşekkür ederim.",
        },
      ],
    },
    {
      id: "1-18",
      en: "Sorry",
      tr: "Üzgün",
      partOfSpeech: ["sıfat", "ünlem"],
      meanings: [
        { partOfSpeech: "sıfat", tr: "üzgün; pişman; acınacak, içler acısı" },
        { partOfSpeech: "ünlem", tr: "özür dilerim, pardon; (soru) efendim?" },
      ],
      examples: [
        {
          en: "She was sorry that she missed the party.",
          tr: "Partiyi kaçırdığı için üzgündü.",
        },
      ],
    },
    {
      id: "1-19",
      en: "Yes",
      tr: "Evet",
      partOfSpeech: ["zarf", "isim"],
      meanings: [
        { partOfSpeech: "zarf", tr: "evet" },
        { partOfSpeech: "isim", tr: "evet yanıtı, kabul oyu" },
      ],
      examples: [
        {
          en: "'Do you like pizza?' 'Yes, I do.'",
          tr: "'Pizza sever misin?' 'Evet, severim.'",
        },
      ],
    },
    {
      id: "1-20",
      en: "No",
      tr: "Hayır",
      partOfSpeech: ["zarf", "belirleyici", "isim"],
      meanings: [
        {
          partOfSpeech: "zarf",
          tr: "hayır; (karşılaştırma) hiç, hiç de ... değil",
        },
        {
          partOfSpeech: "belirleyici",
          tr: "hiç, hiçbir; (No smoking vb.) yasaktır",
        },
        { partOfSpeech: "isim", tr: "hayır cevabı, ret oyu" },
      ],
      examples: [
        {
          en: "No, thank you. I'm not hungry.",
          tr: "Hayır, teşekkür ederim. Aç değilim.",
        },
      ],
    },
    {
      id: "1-21",
      en: "OK / Okay / Okey",
      tr: "Tamam, peki, olur",
      partOfSpeech: ["ünlem", "sıfat", "isim", "fiil"],
      meanings: [
        { partOfSpeech: "ünlem", tr: "tamam, peki, olur" },
        {
          partOfSpeech: "sıfat",
          tr: "iyi, fena değil; uygun, kabul edilebilir",
        },
        { partOfSpeech: "isim", tr: "onay, izin" },
        { partOfSpeech: "fiil", tr: "onaylamak" },
      ],
      examples: [
        {
          en: "OK, let's begin with the first question.",
          tr: "Tamam, ilk soruyla başlayalım.",
        },
        {
          en: "Okay, see you tomorrow!",
          tr: "Tamam, yarın görüşürüz!",
        },
      ],
    },
  ],
};
