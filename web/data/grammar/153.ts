import type { TopicContent } from "@/data/grammar/types";

export const topicContent153: TopicContent = {
  topicId: "153",
  level: "C1",
  title: "Edilgen Infinitive ve Gerund",
  titleEng: "Passive Infinitives and Gerunds",
  titleEx: "To Be Done, Being Done, Passive -ing",
  intro:
    "Gerund ve infinitive de edilgen olabilir. **\\To be done\\** «yapılması», **\\being done\\** «yapılıyor olması» anlamı taşır: **\\She wants to be promoted.\\**, **\\I hate being interrupted.\\** Hangi biçimin geleceğini yine önceki fiil ya da edat belirler. **\\Need\\** fiilinde ilginç bir kısayol vardır: **\\The car needs washing\\** etken görünür, ama **\\needs to be washed\\** anlamına gelir.",
  testIntro:
    "Bu test, **Edilgen Infinitive ve Gerund** konusunda öğrendiklerini farklı soru türleriyle ölçer. Toplam **11 soru** var: **Çoktan Seçmeli** (4), **Boşluk Doldurma** (2), **Doğru / Yanlış** (3) ve **Dinleme** (2). Sorular tek testte karışık sırayla gelir. **Dinleme** sorularında cümleyi dinleyip duyduğun gibi yazacaksın. Testi geçmek için en az **%90** doğru yapman gerekir. Takıldığın bir soru olursa ders bölümüne dönüp örnek cümlelere yeniden göz atabilirsin. Başarılar!",
  lesson: {
    parts: [
      {
        id: "153-1",
        title: "Edilgen Infinitive ve Gerund",
        titleEn: "Passive Infinitives and Gerunds",
        paragraphs: [
          "**Edilgen Infinitive ve Gerund** **\\To Be Done\\**, **\\Being Done\\**, **\\Passive -ing\\** özneyi eylemden çok sürece taşır.",
          "**\\Advanced Passive\\** / **\\Impersonal Passive\\** (ör. **\\It is said that…\\**) raporlarda sıktır. **\\To Be Done\\**, **\\Being Done\\**, **\\Passive -ing\\** tamamlama kalıplarıdır.",
          "**\\Has Been Done\\** / **\\Had Been Built\\** perfect pasif zinciri kurar. **\\Have Done\\** / **\\Get Done\\** ettirgen varyantlardır.",
          "Haber cümlesi: aktifi pasife çevir; **\\To Be Done\\** ile özne bilinmiyorsa impersonel kullan.",
        ],
        examplesTitle: "Örnek cümleler",
        examplesLayout: "columns",
        examplesPerRow: 2,
        exampleHeaders: {
          en: "İngilizce",
          tr: "Türkçe",
        },
        examples: [
          {
            en: "There is a lot of work \\to be done\\ before launch.",
            tr: "Lansmandan önce yapılacak çok iş var.",
            note: "To Be Done",
          },
          {
            en: "The forms to be signed are on your desk.",
            tr: "İmzalanacak formlar masanızda.",
            note: "To Be Done",
          },
          {
            en: "Repairs \\being done\\ on the roof caused some noise.",
            tr: "Çatıda yapılan onarımlar gürültüye yol açtı.",
            note: "Being Done",
          },
          {
            en: "The forms are \\being done\\ in the back office.",
            tr: "Formlar arka ofiste dolduruluyor.",
            note: "Being Done",
          },
          {
            en: "I remember being told the news very clearly.",
            tr: "Haberin bana çok net söylendiğini hatırlıyorum.",
            note: "Passive -ing",
          },
          {
            en: "He hates being ignored in meetings.",
            tr: "Toplantılarda görmezden gelinmekten nefret eder.",
            note: "Passive -ing",
          },
        ],
      },
    ],
  },
  exercisesMultipleChoice: [
    {
      id: "153-mc-1",
      subtopicId: "153-1",
      type: "multiple_choice",
      prompt:
        '"The forms to be signed are on your desk." ifadesinin Türkçesi hangisidir?',
      options: [
        "Toplantılarda görmezden gelinmekten nefret eder.",
        "Çatıda yapılan onarımlar gürültüye yol açtı.",
        "İmzalanacak formlar masanızda.",
        "Haberin bana çok net söylendiğini hatırlıyorum.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **İmzalanacak formlar masanızda.**",
      speakText: "The forms to be signed are on your desk.",
    },
    {
      id: "153-mc-2",
      subtopicId: "153-1",
      type: "multiple_choice",
      prompt:
        '"Repairs being done on the roof caused some noise." ifadesinin Türkçesi hangisidir?',
      options: [
        "Lansmandan önce yapılacak çok iş var.",
        "Toplantılarda görmezden gelinmekten nefret eder.",
        "Haberin bana çok net söylendiğini hatırlıyorum.",
        "Çatıda yapılan onarımlar gürültüye yol açtı.",
      ],
      correctIndex: 3,
      explanation:
        "Doğru çeviri: **Çatıda yapılan onarımlar gürültüye yol açtı.**",
      speakText: "Repairs being done on the roof caused some noise.",
    },
    {
      id: "153-mc-3",
      subtopicId: "153-1",
      type: "multiple_choice",
      prompt:
        '"He hates being ignored in meetings." ifadesinin Türkçesi hangisidir?',
      options: [
        "Toplantılarda görmezden gelinmekten nefret eder.",
        "Haberin bana çok net söylendiğini hatırlıyorum.",
        "Lansmandan önce yapılacak çok iş var.",
        "İmzalanacak formlar masanızda.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru çeviri: **Toplantılarda görmezden gelinmekten nefret eder.**",
      speakText: "He hates being ignored in meetings.",
    },
    {
      id: "153-mc-4",
      subtopicId: "153-1",
      type: "multiple_choice",
      prompt:
        '"The forms are being done in the back office." ifadesinin Türkçesi hangisidir?',
      options: [
        "Formlar arka ofiste dolduruluyor.",
        "Lansmandan önce yapılacak çok iş var.",
        "İmzalanacak formlar masanızda.",
        "Haberin bana çok net söylendiğini hatırlıyorum.",
      ],
      correctIndex: 0,
      explanation: "Doğru çeviri: **Formlar arka ofiste dolduruluyor.**",
      speakText: "The forms are being done in the back office.",
    },
    {
      id: "153-mc-5",
      subtopicId: "153-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **He _____ being ignored in meetings.** ("Toplantılarda görmezden gelinmekten nefret eder.")',
      options: ["hate", "hates", "hating", "is hate"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **hates**: He hates being ignored in meetings. (Passive -ing)",
      speakText: "He hates being ignored in meetings.",
    },
    {
      id: "153-mc-6",
      subtopicId: "153-1",
      type: "multiple_choice",
      prompt:
        '"I remember being told the news very clearly." ifadesinin Türkçesi hangisidir?',
      options: [
        "Toplantılarda görmezden gelinmekten nefret eder.",
        "İmzalanacak formlar masanızda.",
        "Haberin bana çok net söylendiğini hatırlıyorum.",
        "Çatıda yapılan onarımlar gürültüye yol açtı.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru çeviri: **Haberin bana çok net söylendiğini hatırlıyorum.**",
      speakText: "I remember being told the news very clearly.",
    },
    {
      id: "153-mc-7",
      subtopicId: "153-1",
      type: "multiple_choice",
      prompt:
        '"There is a lot of work to be done before launch." ifadesinin Türkçesi hangisidir?',
      options: [
        "Formlar arka ofiste dolduruluyor.",
        "Toplantılarda görmezden gelinmekten nefret eder.",
        "Lansmandan önce yapılacak çok iş var.",
        "İmzalanacak formlar masanızda.",
      ],
      correctIndex: 2,
      explanation: "Doğru çeviri: **Lansmandan önce yapılacak çok iş var.**",
      speakText: "There is a lot of work to be done before launch.",
    },
    {
      id: "153-mc-8",
      subtopicId: "153-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **I _____ being told the news very clearly.** ("Haberin bana çok net söylendiğini hatırlıyorum.")',
      options: ["remembering", "to remember", "remember", "remembers"],
      correctIndex: 2,
      explanation:
        "Doğru cevap **remember**: I remember being told the news very clearly. (Passive -ing)",
      speakText: "I remember being told the news very clearly.",
    },
  ],
  exercisesFillBlank: [
    {
      id: "153-fb-1",
      subtopicId: "153-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **He _____ (hate) being ignored in meetings.** ("Toplantılarda görmezden gelinmekten nefret eder.")',
      answer: "hates",
      acceptedAnswers: ["hates"],
      explanation:
        "Doğru cevap **hates**: He hates being ignored in meetings. (Passive -ing)",
      speakText: "He hates being ignored in meetings.",
    },
    {
      id: "153-fb-2",
      subtopicId: "153-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The forms to be signed _____ (be) on your desk.** ("İmzalanacak formlar masanızda.")',
      answer: "are",
      acceptedAnswers: ["are"],
      explanation:
        "Doğru cevap **are**: The forms to be signed are on your desk. (To Be Done)",
      speakText: "The forms to be signed are on your desk.",
    },
    {
      id: "153-fb-3",
      subtopicId: "153-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **Repairs _____ on the roof caused some noise.** ("Çatıda yapılan onarımlar gürültüye yol açtı.")',
      answer: "being done",
      acceptedAnswers: ["being done"],
      explanation:
        "Doğru cevap **being done**: Repairs being done on the roof caused some noise. (Being Done)",
      speakText: "Repairs being done on the roof caused some noise.",
    },
    {
      id: "153-fb-4",
      subtopicId: "153-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **I _____ being told the news very clearly.** ("Haberin bana çok net söylendiğini hatırlıyorum.")',
      answer: "remember",
      acceptedAnswers: ["remember"],
      explanation:
        "Doğru cevap **remember**: I remember being told the news very clearly. (Passive -ing)",
      speakText: "I remember being told the news very clearly.",
    },
  ],
  exercisesTrueFalse: [
    {
      id: "153-tf-1",
      subtopicId: "153-1",
      type: "true_false",
      prompt:
        '"He hate being ignored in meetings." cümlesi ("Toplantılarda görmezden gelinmekten nefret eder.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **hate** yerine **hates** gelmeli: He hates being ignored in meetings.",
    },
    {
      id: "153-tf-2",
      subtopicId: "153-1",
      type: "true_false",
      prompt:
        '"Repairs being done on the roof caused some noise." cümlesi ("Çatıda yapılan onarımlar gürültüye yol açtı.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **Repairs being done on the roof caused some noise.** (Being Done)",
      speakText: "Repairs being done on the roof caused some noise.",
    },
    {
      id: "153-tf-3",
      subtopicId: "153-1",
      type: "true_false",
      prompt:
        '"There is a lot of work to be done before launch." cümlesi ("Lansmandan önce yapılacak çok iş var.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **There is a lot of work to be done before launch.** (To Be Done)",
      speakText: "There is a lot of work to be done before launch.",
    },
    {
      id: "153-tf-4",
      subtopicId: "153-1",
      type: "true_false",
      prompt:
        '"He hates being ignored in meetings." cümlesi ("Toplantılarda görmezden gelinmekten nefret eder.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **He hates being ignored in meetings.** (Passive -ing)",
      speakText: "He hates being ignored in meetings.",
    },
    {
      id: "153-tf-5",
      subtopicId: "153-1",
      type: "true_false",
      prompt:
        '"I remember being told the news very clearly." cümlesi ("Haberin bana çok net söylendiğini hatırlıyorum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **I remember being told the news very clearly.** (Passive -ing)",
      speakText: "I remember being told the news very clearly.",
    },
    {
      id: "153-tf-6",
      subtopicId: "153-1",
      type: "true_false",
      prompt:
        '"The forms to be signed are on your desk." cümlesi ("İmzalanacak formlar masanızda.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **The forms to be signed are on your desk.** (To Be Done)",
      speakText: "The forms to be signed are on your desk.",
    },
  ],
  exercisesMatching: [
    {
      id: "153-match-1",
      subtopicId: "153-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "The forms are being done in the back office.",
          right: "Formlar arka ofiste dolduruluyor.",
        },
        {
          left: "Repairs being done on the roof caused some noise.",
          right: "Çatıda yapılan onarımlar gürültüye yol açtı.",
        },
        {
          left: "He hates being ignored in meetings.",
          right: "Toplantılarda görmezden gelinmekten nefret eder.",
        },
        {
          left: "The forms to be signed are on your desk.",
          right: "İmzalanacak formlar masanızda.",
        },
      ],
    },
    {
      id: "153-match-2",
      subtopicId: "153-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "There is a lot of work to be done before launch.",
          right: "Lansmandan önce yapılacak çok iş var.",
        },
        {
          left: "The forms to be signed are on your desk.",
          right: "İmzalanacak formlar masanızda.",
        },
        {
          left: "Repairs being done on the roof caused some noise.",
          right: "Çatıda yapılan onarımlar gürültüye yol açtı.",
        },
        {
          left: "I remember being told the news very clearly.",
          right: "Haberin bana çok net söylendiğini hatırlıyorum.",
        },
      ],
    },
    {
      id: "153-match-3",
      subtopicId: "153-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "I remember being told the news very clearly.",
          right: "Haberin bana çok net söylendiğini hatırlıyorum.",
        },
        {
          left: "He hates being ignored in meetings.",
          right: "Toplantılarda görmezden gelinmekten nefret eder.",
        },
        {
          left: "There is a lot of work to be done before launch.",
          right: "Lansmandan önce yapılacak çok iş var.",
        },
        {
          left: "The forms to be signed are on your desk.",
          right: "İmzalanacak formlar masanızda.",
        },
      ],
    },
    {
      id: "153-match-4",
      subtopicId: "153-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I remember being told the news very clearly.",
          right: "Haberin bana çok net söylendiğini hatırlıyorum.",
        },
        {
          left: "The forms to be signed are on your desk.",
          right: "İmzalanacak formlar masanızda.",
        },
        {
          left: "He hates being ignored in meetings.",
          right: "Toplantılarda görmezden gelinmekten nefret eder.",
        },
        {
          left: "The forms are being done in the back office.",
          right: "Formlar arka ofiste dolduruluyor.",
        },
      ],
    },
    {
      id: "153-match-5",
      subtopicId: "153-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Repairs being done on the roof caused some noise.",
          right: "Çatıda yapılan onarımlar gürültüye yol açtı.",
        },
        {
          left: "The forms are being done in the back office.",
          right: "Formlar arka ofiste dolduruluyor.",
        },
        {
          left: "There is a lot of work to be done before launch.",
          right: "Lansmandan önce yapılacak çok iş var.",
        },
        {
          left: "He hates being ignored in meetings.",
          right: "Toplantılarda görmezden gelinmekten nefret eder.",
        },
      ],
    },
    {
      id: "153-match-6",
      subtopicId: "153-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "He hates being ignored in meetings.",
          right: "Toplantılarda görmezden gelinmekten nefret eder.",
        },
        {
          left: "The forms to be signed are on your desk.",
          right: "İmzalanacak formlar masanızda.",
        },
        {
          left: "Repairs being done on the roof caused some noise.",
          right: "Çatıda yapılan onarımlar gürültüye yol açtı.",
        },
        {
          left: "I remember being told the news very clearly.",
          right: "Haberin bana çok net söylendiğini hatırlıyorum.",
        },
      ],
    },
    {
      id: "153-match-7",
      subtopicId: "153-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "There is a lot of work to be done before launch.",
          right: "Lansmandan önce yapılacak çok iş var.",
        },
        {
          left: "He hates being ignored in meetings.",
          right: "Toplantılarda görmezden gelinmekten nefret eder.",
        },
        {
          left: "The forms are being done in the back office.",
          right: "Formlar arka ofiste dolduruluyor.",
        },
        {
          left: "The forms to be signed are on your desk.",
          right: "İmzalanacak formlar masanızda.",
        },
      ],
    },
    {
      id: "153-match-8",
      subtopicId: "153-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "There is a lot of work to be done before launch.",
          right: "Lansmandan önce yapılacak çok iş var.",
        },
        {
          left: "I remember being told the news very clearly.",
          right: "Haberin bana çok net söylendiğini hatırlıyorum.",
        },
        {
          left: "Repairs being done on the roof caused some noise.",
          right: "Çatıda yapılan onarımlar gürültüye yol açtı.",
        },
        {
          left: "He hates being ignored in meetings.",
          right: "Toplantılarda görmezden gelinmekten nefret eder.",
        },
      ],
    },
    {
      id: "153-match-9",
      subtopicId: "153-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "He hates being ignored in meetings.",
          right: "Toplantılarda görmezden gelinmekten nefret eder.",
        },
        {
          left: "The forms are being done in the back office.",
          right: "Formlar arka ofiste dolduruluyor.",
        },
        {
          left: "I remember being told the news very clearly.",
          right: "Haberin bana çok net söylendiğini hatırlıyorum.",
        },
        {
          left: "There is a lot of work to be done before launch.",
          right: "Lansmandan önce yapılacak çok iş var.",
        },
      ],
    },
    {
      id: "153-match-10",
      subtopicId: "153-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "He hates being ignored in meetings.",
          right: "Toplantılarda görmezden gelinmekten nefret eder.",
        },
        {
          left: "I remember being told the news very clearly.",
          right: "Haberin bana çok net söylendiğini hatırlıyorum.",
        },
        {
          left: "The forms are being done in the back office.",
          right: "Formlar arka ofiste dolduruluyor.",
        },
        {
          left: "Repairs being done on the roof caused some noise.",
          right: "Çatıda yapılan onarımlar gürültüye yol açtı.",
        },
      ],
    },
    {
      id: "153-match-11",
      subtopicId: "153-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "There is a lot of work to be done before launch.",
          right: "Lansmandan önce yapılacak çok iş var.",
        },
        {
          left: "I remember being told the news very clearly.",
          right: "Haberin bana çok net söylendiğini hatırlıyorum.",
        },
        {
          left: "The forms to be signed are on your desk.",
          right: "İmzalanacak formlar masanızda.",
        },
        {
          left: "The forms are being done in the back office.",
          right: "Formlar arka ofiste dolduruluyor.",
        },
      ],
    },
    {
      id: "153-match-12",
      subtopicId: "153-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "The forms are being done in the back office.",
          right: "Formlar arka ofiste dolduruluyor.",
        },
        {
          left: "Repairs being done on the roof caused some noise.",
          right: "Çatıda yapılan onarımlar gürültüye yol açtı.",
        },
        {
          left: "There is a lot of work to be done before launch.",
          right: "Lansmandan önce yapılacak çok iş var.",
        },
        {
          left: "I remember being told the news very clearly.",
          right: "Haberin bana çok net söylendiğini hatırlıyorum.",
        },
      ],
    },
    {
      id: "153-match-13",
      subtopicId: "153-1",
      type: "matching",
      prompt: "İngilizce ifadeyi Türkçe karşılığıyla eşleştir.",
      pairs: [
        {
          left: "I remember being told the news very clearly.",
          right: "Haberin bana çok net söylendiğini hatırlıyorum.",
        },
        {
          left: "The forms to be signed are on your desk.",
          right: "İmzalanacak formlar masanızda.",
        },
        {
          left: "Repairs being done on the roof caused some noise.",
          right: "Çatıda yapılan onarımlar gürültüye yol açtı.",
        },
        {
          left: "The forms are being done in the back office.",
          right: "Formlar arka ofiste dolduruluyor.",
        },
      ],
    },
    {
      id: "153-match-14",
      subtopicId: "153-1",
      type: "matching",
      prompt: "Cümleleri anlamlarıyla eşleştir.",
      pairs: [
        {
          left: "Repairs being done on the roof caused some noise.",
          right: "Çatıda yapılan onarımlar gürültüye yol açtı.",
        },
        {
          left: "He hates being ignored in meetings.",
          right: "Toplantılarda görmezden gelinmekten nefret eder.",
        },
        {
          left: "There is a lot of work to be done before launch.",
          right: "Lansmandan önce yapılacak çok iş var.",
        },
        {
          left: "The forms to be signed are on your desk.",
          right: "İmzalanacak formlar masanızda.",
        },
      ],
    },
    {
      id: "153-match-15",
      subtopicId: "153-1",
      type: "matching",
      prompt: "Örnekleri doğru çevirileriyle eşleştir.",
      pairs: [
        {
          left: "Repairs being done on the roof caused some noise.",
          right: "Çatıda yapılan onarımlar gürültüye yol açtı.",
        },
        {
          left: "There is a lot of work to be done before launch.",
          right: "Lansmandan önce yapılacak çok iş var.",
        },
        {
          left: "The forms are being done in the back office.",
          right: "Formlar arka ofiste dolduruluyor.",
        },
        {
          left: "The forms to be signed are on your desk.",
          right: "İmzalanacak formlar masanızda.",
        },
      ],
    },
  ],
  exercisesCrossword: [
    {
      id: "153-cw-1",
      subtopicId: "153-1",
      type: "crossword",
      rows: 3,
      cols: 8,
      clues: [
        {
          number: 1,
          direction: "across",
          text: 'I _____ being told the news very clearly. ("Haberin bana çok net söylendiğini hatırlıyorum.")',
          answer: "REMEMBER",
          row: 0,
          col: 0,
        },
        {
          number: 2,
          direction: "across",
          text: 'He _____ (hate) being ignored in meetings. ("Toplantılarda görmezden gelinmekten nefret eder.")',
          answer: "HATES",
          row: 1,
          col: 0,
        },
        {
          number: 3,
          direction: "across",
          text: 'The forms to be signed _____ (be) on your desk. ("İmzalanacak formlar masanızda.")',
          answer: "ARE",
          row: 2,
          col: 0,
        },
      ],
    },
  ],
  exercisesListening: [
    {
      id: "153-listen-1",
      subtopicId: "153-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "Repairs being done on the roof caused some noise.",
      answer: "Repairs being done on the roof caused some noise.",
      acceptedAnswers: [
        "Repairs being done on the roof caused some noise.",
        "Repairs being done on the roof caused some noise",
      ],
      explanation:
        'Duyulan cümle: **Repairs being done on the roof caused some noise.** ("Çatıda yapılan onarımlar gürültüye yol açtı.")',
    },
    {
      id: "153-listen-2",
      subtopicId: "153-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "The forms to be signed are on your desk.",
      answer: "The forms to be signed are on your desk.",
      acceptedAnswers: [
        "The forms to be signed are on your desk.",
        "The forms to be signed are on your desk",
      ],
      explanation:
        'Duyulan cümle: **The forms to be signed are on your desk.** ("İmzalanacak formlar masanızda.")',
    },
    {
      id: "153-listen-3",
      subtopicId: "153-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "The forms are being done in the back office.",
      answer: "The forms are being done in the back office.",
      acceptedAnswers: [
        "The forms are being done in the back office.",
        "The forms are being done in the back office",
      ],
      explanation:
        'Duyulan cümle: **The forms are being done in the back office.** ("Formlar arka ofiste dolduruluyor.")',
    },
    {
      id: "153-listen-4",
      subtopicId: "153-1",
      type: "listening",
      prompt: "Duyduğun İngilizce cümleyi yaz.",
      speakText: "I remember being told the news very clearly.",
      answer: "I remember being told the news very clearly.",
      acceptedAnswers: [
        "I remember being told the news very clearly.",
        "I remember being told the news very clearly",
      ],
      explanation:
        'Duyulan cümle: **I remember being told the news very clearly.** ("Haberin bana çok net söylendiğini hatırlıyorum.")',
    },
  ],
  test: [
    {
      id: "test-153-mc-1",
      subtopicId: "153-1",
      type: "multiple_choice",
      prompt:
        '"Toplantılarda görmezden gelinmekten nefret eder." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "He hate being ignored in meetings.",
        "He hating being ignored in meetings.",
        "He hates being ignored in meetings.",
        "The forms to be signed are on your desk.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **He hates being ignored in meetings.** (Passive -ing)",
    },
    {
      id: "test-153-mc-2",
      subtopicId: "153-1",
      type: "multiple_choice",
      prompt:
        '"İmzalanacak formlar masanızda." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "The forms to be signed am on your desk.",
        "He hates being ignored in meetings.",
        "The forms to be signed are on your desk.",
        "The forms to be signed is on your desk.",
      ],
      correctIndex: 2,
      explanation:
        "Doğru cümle: **The forms to be signed are on your desk.** (To Be Done)",
    },
    {
      id: "test-153-mc-3",
      subtopicId: "153-1",
      type: "multiple_choice",
      prompt:
        '"Haberin bana çok net söylendiğini hatırlıyorum." cümlesinin doğru İngilizcesi hangisidir?',
      options: [
        "I remember being told the news very clearly.",
        "I remembers being told the news very clearly.",
        "The forms are being done in the back office.",
        "I remembering being told the news very clearly.",
      ],
      correctIndex: 0,
      explanation:
        "Doğru cümle: **I remember being told the news very clearly.** (Passive -ing)",
    },
    {
      id: "test-153-mc-4",
      subtopicId: "153-1",
      type: "multiple_choice",
      prompt:
        'Boşluğa hangisi gelmelidir? **The forms to be signed _____ on your desk.** ("İmzalanacak formlar masanızda.")',
      options: ["am", "are", "is", "be"],
      correctIndex: 1,
      explanation:
        "Doğru cevap **are**: The forms to be signed are on your desk. (To Be Done)",
      speakText: "The forms to be signed are on your desk.",
    },
    {
      id: "test-153-fb-1",
      subtopicId: "153-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **The forms are _____ in the back office.** ("Formlar arka ofiste dolduruluyor.")',
      answer: "being done",
      acceptedAnswers: ["being done"],
      explanation:
        "Doğru cevap **being done**: The forms are being done in the back office. (Being Done)",
      speakText: "The forms are being done in the back office.",
    },
    {
      id: "test-153-fb-2",
      subtopicId: "153-1",
      type: "fill_blank",
      prompt:
        'Boşluğu doldur: **There is a lot of work _____ before launch.** ("Lansmandan önce yapılacak çok iş var.")',
      answer: "to be done",
      acceptedAnswers: ["to be done"],
      explanation:
        "Doğru cevap **to be done**: There is a lot of work to be done before launch. (To Be Done)",
      speakText: "There is a lot of work to be done before launch.",
    },
    {
      id: "test-153-tf-1",
      subtopicId: "153-1",
      type: "true_false",
      prompt:
        '"I remembers being told the news very clearly." cümlesi ("Haberin bana çok net söylendiğini hatırlıyorum.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **remembers** yerine **remember** gelmeli: I remember being told the news very clearly.",
    },
    {
      id: "test-153-tf-2",
      subtopicId: "153-1",
      type: "true_false",
      prompt:
        '"The forms are being done in the back office." cümlesi ("Formlar arka ofiste dolduruluyor.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 0,
      explanation:
        "Doğru: **The forms are being done in the back office.** (Being Done)",
      speakText: "The forms are being done in the back office.",
    },
    {
      id: "test-153-tf-3",
      subtopicId: "153-1",
      type: "true_false",
      prompt:
        '"The forms to be signed am on your desk." cümlesi ("İmzalanacak formlar masanızda.") dilbilgisi açısından doğrudur.',
      options: ["Doğru", "Yanlış"],
      correctIndex: 1,
      explanation:
        "Yanlış. **am** yerine **are** gelmeli: The forms to be signed are on your desk.",
    },
    {
      id: "test-153-listen-1",
      subtopicId: "153-1",
      type: "listening",
      prompt: "Ses kaydındaki cümleyi yaz.",
      speakText: "He hates being ignored in meetings.",
      answer: "He hates being ignored in meetings.",
      acceptedAnswers: [
        "He hates being ignored in meetings.",
        "He hates being ignored in meetings",
      ],
      explanation:
        'Duyulan cümle: **He hates being ignored in meetings.** ("Toplantılarda görmezden gelinmekten nefret eder.")',
    },
    {
      id: "test-153-listen-2",
      subtopicId: "153-1",
      type: "listening",
      prompt: "Dinlediğin cümleyi yaz.",
      speakText: "There is a lot of work to be done before launch.",
      answer: "There is a lot of work to be done before launch.",
      acceptedAnswers: [
        "There is a lot of work to be done before launch.",
        "There is a lot of work to be done before launch",
      ],
      explanation:
        'Duyulan cümle: **There is a lot of work to be done before launch.** ("Lansmandan önce yapılacak çok iş var.")',
    },
  ],
};
