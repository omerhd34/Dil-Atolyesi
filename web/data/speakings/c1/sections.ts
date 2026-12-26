import type { SpeakingSection } from "@/data/speakings/types";

export const c1SpeakingSections: SpeakingSection[] = [
  {
    id: "c1-speaking-brokering-a-deal",
    level: "C1",
    title: "Zor Bir Müzakere",
    titleEn: "Brokering a Deal",
    summaryTr: "Çıkmaza giren bir görüşmede ortak zemin bulma.",
    glossary: {
      adjourn: "ara vermek",
      feasible: "uygulanabilir",
      figure: "rakam",
      frustration: "hayal kırıklığı",
      guaranteed: "garantili",
      proposing: "öneren",
      shareholders: "hissedarlar",
    },
    model: {
      contactName: "Chief Negotiator Hale",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "14:41",
          text: "With respect, your latest offer falls well short of what my members will accept.",
          textTr:
            "Saygısızlık etmek istemem ama son teklifiniz üyelerimin kabul edeceği düzeyin çok altında.",
        },
        {
          id: "m2",
          sender: "me",
          time: "14:42",
          text: "I understand the frustration, but let's separate what is ideal from what is feasible.",
          textTr:
            "Hayal kırıklığını anlıyorum ama ideal olanla uygulanabilir olanı birbirinden ayıralım.",
        },
        {
          id: "m3",
          sender: "them",
          time: "14:43",
          text: "Feasible for whom? Your shareholders had a record year.",
          textTr:
            "Kimin için uygulanabilir? Hissedarlarınız rekor bir yıl geçirdi.",
        },
        {
          id: "m4",
          sender: "me",
          time: "14:44",
          text: "Which is precisely why we're proposing a profit share on top of the base increase.",
          textTr:
            "Tam da bu yüzden temel artışa ek olarak kâr payı öneriyoruz.",
        },
        {
          id: "m5",
          sender: "them",
          time: "14:45",
          text: "Put a guaranteed minimum on that and we might have something to discuss.",
          textTr:
            "Buna garantili bir alt sınır koyarsanız konuşacak bir şeyimiz olabilir.",
        },
        {
          id: "m6",
          sender: "me",
          time: "14:46",
          text: "Then let's adjourn for an hour, and I'll come back with a figure.",
          textTr: "O hâlde bir saat ara verelim, ben de bir rakamla döneyim.",
        },
      ],
    },
    practice: {
      wheel: {
        id: "wheel-1",
        instruction:
          "Spin the wheel and speak about the topic for two minutes.",
        instructionTr: "Çarkı çevir ve çıkan bölüm hakkında 2 dakika konuş.",
        items: [
          {
            id: "p1",
            prompt: "What makes a compromise feel fair?",
            promptTr: "Bir uzlaşmayı adil hissettiren nedir?",
          },
          {
            id: "p2",
            prompt: "When should you walk away from a deal?",
            promptTr: "Bir anlaşmadan ne zaman vazgeçmelisin?",
          },
          {
            id: "p3",
            prompt: "How do emotions influence negotiations?",
            promptTr: "Duygular müzakereleri nasıl etkiler?",
          },
          {
            id: "p4",
            prompt: "Describe a compromise you later regretted.",
            promptTr: "Sonradan pişman olduğun bir uzlaşmayı anlat.",
          },
        ],
        hint: "Her bölüm için önce kısa not al, sonra yüksek sesle konuş.",
      },
      openBox: {
        id: "box-1",
        instruction: "Open a box and speak about the topic for two minutes.",
        instructionTr:
          "Bir kutuya dokun; çıkan bölüm hakkında mikrofonla 2 dakika konuş.",
        items: [
          {
            id: "b1",
            prompt: "Negotiate a deadline with a demanding client.",
            promptTr: "Talepkâr bir müşteriyle teslim tarihi pazarlığı yap.",
          },
          {
            id: "b2",
            prompt: "Reject an offer without closing the door.",
            promptTr: "Kapıyı kapatmadan bir teklifi reddet.",
          },
          {
            id: "b3",
            prompt: "Mediate between two departments.",
            promptTr: "İki departman arasında arabuluculuk yap.",
          },
        ],
        hint: "Kutuları sırayla veya rastgele açabilirsin.",
      },
      randomCards: {
        id: "cards-1",
        instruction:
          "Shuffle the deck, deal a card and speak about the prompt.",
        instructionTr:
          "Desteye dokun; çıkan bölüm hakkında mikrofonla 2 dakika konuş.",
        items: [
          {
            id: "c1",
            prompt: "Is it ever acceptable to bluff?",
            promptTr: "Blöf yapmak hiç kabul edilebilir mi?",
          },
          {
            id: "c2",
            prompt: "Do strikes still work?",
            promptTr: "Grevler hâlâ işe yarıyor mu?",
          },
          {
            id: "c3",
            prompt: "Is meeting halfway always the best solution?",
            promptTr: "Ortada buluşmak her zaman en iyi çözüm müdür?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Separate what is ideal from what is feasible",
          speakWhenDoneTr: "İdeal olanı uygulanabilir olandan ayır.",
          words: [
            {
              answer: "separate",
              letters: ["e", "p", "a", "r", "t", "s", "e", "a"],
            },
            { answer: "what", letters: ["w", "t", "h", "a"] },
            { answer: "is", letters: ["s", "i"] },
            { answer: "ideal", letters: ["e", "i", "l", "d", "a"] },
            { answer: "from", letters: ["r", "o", "f", "m"] },
            { answer: "what", letters: ["a", "h", "w", "t"] },
            { answer: "is", letters: ["s", "i"] },
            {
              answer: "feasible",
              letters: ["f", "l", "s", "e", "e", "i", "b", "a"],
            },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "We might have something to discuss",
          speakWhenDoneTr: "Konuşacak bir şeyimiz olabilir.",
          words: [
            { answer: "we", letters: ["e", "w"] },
            { answer: "might", letters: ["t", "i", "m", "g", "h"] },
            { answer: "have", letters: ["a", "h", "e", "v"] },
            {
              answer: "something",
              letters: ["t", "n", "e", "i", "m", "s", "h", "g", "o"],
            },
            { answer: "to", letters: ["o", "t"] },
            { answer: "discuss", letters: ["i", "s", "u", "d", "s", "c", "s"] },
          ],
        },
      ],
    },
  },
  {
    id: "c1-speaking-an-awkward-discovery",
    level: "C1",
    title: "Etik İkilem",
    titleEn: "An Awkward Discovery",
    summaryTr: "İş yerinde etik bir sorunu nasıl bildireceğini tartışma.",
    glossary: {
      conveniently: "işine gelecek şekilde",
      deliberate: "kasıtlı",
      dread: "çok korkmak",
      flatters: "olduğundan iyi gösterir",
      hypothetically: "varsayımsal olarak",
      labelled: "damgalanmış",
      rounded: "yuvarlanmış",
      tales: "(tell tales) ispiyonculuk yapmak",
    },
    model: {
      contactName: "Colleague Simon",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "me",
          time: "14:40",
          text: "Simon, hypothetically, what would you do if you found errors in a published report?",
          textTr:
            "Simon, varsayımsal olarak, yayımlanmış bir raporda hatalar bulsan ne yapardın?",
        },
        {
          id: "m2",
          sender: "them",
          time: "14:42",
          text: "That depends. Are we talking about typing mistakes or something more deliberate?",
          textTr:
            "Duruma göre değişir. Yazım hatalarından mı söz ediyoruz, daha kasıtlı bir şeyden mi?",
        },
        {
          id: "m3",
          sender: "me",
          time: "14:44",
          text: "The figures have been rounded in a way that conveniently flatters us.",
          textTr:
            "Rakamlar, işimize gelecek ve bizi iyi gösterecek şekilde yuvarlanmış.",
        },
        {
          id: "m4",
          sender: "them",
          time: "14:45",
          text: "Then sitting on it makes you part of the problem, uncomfortable as that is.",
          textTr:
            "O zaman ne kadar rahatsız edici olsa da bunu saklamak seni sorunun parçası yapar.",
        },
        {
          id: "m5",
          sender: "me",
          time: "14:47",
          text: "I dread being labelled as the person who tells tales.",
          textTr: "İspiyoncu damgası yemekten çok korkuyorum.",
        },
        {
          id: "m6",
          sender: "them",
          time: "14:48",
          text: "Raise it as a question first. It gives people a chance to correct themselves.",
          textTr:
            "Önce bunu bir soru olarak gündeme getir. Bu, insanlara kendilerini düzeltme fırsatı verir.",
        },
      ],
    },
    practice: {
      wheel: {
        id: "wheel-1",
        instruction:
          "Spin the wheel and speak about the topic for two minutes.",
        instructionTr: "Çarkı çevir ve çıkan bölüm hakkında 2 dakika konuş.",
        items: [
          {
            id: "p1",
            prompt: "Would you report a colleague's dishonesty?",
            promptTr:
              "Bir meslektaşının dürüst olmayan davranışını bildirir miydin?",
          },
          {
            id: "p2",
            prompt: "When does loyalty become complicity?",
            promptTr: "Sadakat ne zaman suç ortaklığına dönüşür?",
          },
          {
            id: "p3",
            prompt: "How should companies protect those who speak up?",
            promptTr: "Şirketler sesini yükseltenleri nasıl korumalı?",
          },
          {
            id: "p4",
            prompt: "Describe a moral dilemma you have faced.",
            promptTr: "Karşılaştığın ahlaki bir ikilemi anlat.",
          },
        ],
        hint: "Her bölüm için önce kısa not al, sonra yüksek sesle konuş.",
      },
      openBox: {
        id: "box-1",
        instruction: "Open a box and speak about the topic for two minutes.",
        instructionTr:
          "Bir kutuya dokun; çıkan bölüm hakkında mikrofonla 2 dakika konuş.",
        items: [
          {
            id: "b1",
            prompt: "Raise a sensitive concern with your manager.",
            promptTr: "Yöneticinle hassas bir konuyu konuş.",
          },
          {
            id: "b2",
            prompt: "Advise a friend who has discovered a secret.",
            promptTr: "Bir sır keşfeden arkadaşına tavsiye ver.",
          },
          {
            id: "b3",
            prompt: "Admit a professional mistake to your team.",
            promptTr: "Ekibine mesleki bir hatanı itiraf et.",
          },
        ],
        hint: "Kutuları sırayla veya rastgele açabilirsin.",
      },
      randomCards: {
        id: "cards-1",
        instruction:
          "Shuffle the deck, deal a card and speak about the prompt.",
        instructionTr:
          "Desteye dokun; çıkan bölüm hakkında mikrofonla 2 dakika konuş.",
        items: [
          {
            id: "c1",
            prompt: "Is keeping silent a form of lying?",
            promptTr: "Sessiz kalmak bir tür yalan mıdır?",
          },
          {
            id: "c2",
            prompt: "Do ends ever justify means?",
            promptTr: "Amaç araçları hiç haklı çıkarır mı?",
          },
          {
            id: "c3",
            prompt: "Can a company have a conscience?",
            promptTr: "Bir şirketin vicdanı olabilir mi?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Raise it as a question first",
          speakWhenDoneTr: "Önce bunu bir soru olarak gündeme getir.",
          words: [
            { answer: "raise", letters: ["i", "e", "s", "r", "a"] },
            { answer: "it", letters: ["t", "i"] },
            { answer: "as", letters: ["s", "a"] },
            { answer: "a", letters: ["a"] },
            {
              answer: "question",
              letters: ["i", "o", "q", "e", "u", "n", "s", "t"],
            },
            { answer: "first", letters: ["s", "i", "t", "f", "r"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Silence makes you part of the problem",
          speakWhenDoneTr: "Sessizlik seni sorunun parçası yapar.",
          words: [
            { answer: "silence", letters: ["e", "i", "l", "s", "e", "c", "n"] },
            { answer: "makes", letters: ["a", "k", "s", "m", "e"] },
            { answer: "you", letters: ["o", "u", "y"] },
            { answer: "part", letters: ["p", "t", "r", "a"] },
            { answer: "of", letters: ["f", "o"] },
            { answer: "the", letters: ["h", "t", "e"] },
            { answer: "problem", letters: ["m", "e", "b", "l", "o", "r", "p"] },
          ],
        },
      ],
    },
  },
  {
    id: "c1-speaking-restore-or-rebuild",
    level: "C1",
    title: "Mimari Tartışma",
    titleEn: "Restore or Rebuild?",
    summaryTr: "Tarihî bir binanın geleceğini tartışma.",
    glossary: {
      belonging: "aidiyet",
      concrete: "beton",
      demolishing: "yıkma",
      erase: "silmek",
      facade: "ön cephe",
      preserve: "korumak",
      purists: "katı gelenekçiler",
      sentiment: "duygusallık",
      swallow: "yutmak",
      taxidermy: "hayvan doldurma sanatı",
    },
    model: {
      contactName: "Architect Bernard",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "13:31",
          text: "Restoring that theatre would swallow the entire cultural budget.",
          textTr: "O tiyatroyu restore etmek kültür bütçesinin tamamını yutar.",
        },
        {
          id: "m2",
          sender: "me",
          time: "13:33",
          text: "Demolishing it would erase the one building everybody here has a memory of.",
          textTr:
            "Yıkmak ise buradaki herkesin bir anısı olan tek binayı silip atar.",
        },
        {
          id: "m3",
          sender: "them",
          time: "13:35",
          text: "Sentiment doesn't hold up a roof, I'm afraid.",
          textTr: "Korkarım duygusallık bir çatıyı ayakta tutmaz.",
        },
        {
          id: "m4",
          sender: "me",
          time: "13:36",
          text: "Nor does concrete create belonging. Couldn't we preserve the facade and modernise the interior?",
          textTr:
            "Beton da aidiyet yaratmaz. Ön cepheyi koruyup iç mekânı yenileyemez miyiz?",
        },
        {
          id: "m5",
          sender: "them",
          time: "13:38",
          text: "Purists would call that taxidermy.",
          textTr: "Katı gelenekçiler buna hayvan doldurma sanatı der.",
        },
        {
          id: "m6",
          sender: "me",
          time: "13:40",
          text: "Perhaps, but I'd take a living building with an old face over a car park.",
          textTr:
            "Belki, ama eski yüzlü yaşayan bir binayı bir otoparka tercih ederim.",
        },
      ],
    },
    practice: {
      wheel: {
        id: "wheel-1",
        instruction:
          "Spin the wheel and speak about the topic for two minutes.",
        instructionTr: "Çarkı çevir ve çıkan bölüm hakkında 2 dakika konuş.",
        items: [
          {
            id: "p1",
            prompt: "Which building in your city should never be demolished?",
            promptTr: "Şehrindeki hangi bina asla yıkılmamalı?",
          },
          {
            id: "p2",
            prompt: "How does architecture affect your mood?",
            promptTr: "Mimari ruh hâlini nasıl etkiler?",
          },
          {
            id: "p3",
            prompt: "Should cities look alike?",
            promptTr: "Şehirler birbirine benzemeli mi?",
          },
          {
            id: "p4",
            prompt: "What makes a public space welcoming?",
            promptTr: "Bir kamusal alanı davetkâr yapan nedir?",
          },
        ],
        hint: "Her bölüm için önce kısa not al, sonra yüksek sesle konuş.",
      },
      openBox: {
        id: "box-1",
        instruction: "Open a box and speak about the topic for two minutes.",
        instructionTr:
          "Bir kutuya dokun; çıkan bölüm hakkında mikrofonla 2 dakika konuş.",
        items: [
          {
            id: "b1",
            prompt: "Argue for demolishing an unpopular building.",
            promptTr: "Sevilmeyen bir binanın yıkılmasını savun.",
          },
          {
            id: "b2",
            prompt: "Present a renovation plan to residents.",
            promptTr: "Sakinlere bir yenileme planı sun.",
          },
          {
            id: "b3",
            prompt: "Describe a building as if to a blind visitor.",
            promptTr:
              "Bir binayı görme engelli bir ziyaretçiye anlatır gibi tarif et.",
          },
        ],
        hint: "Kutuları sırayla veya rastgele açabilirsin.",
      },
      randomCards: {
        id: "cards-1",
        instruction:
          "Shuffle the deck, deal a card and speak about the prompt.",
        instructionTr:
          "Desteye dokun; çıkan bölüm hakkında mikrofonla 2 dakika konuş.",
        items: [
          {
            id: "c1",
            prompt: "Is a replica as valuable as the original?",
            promptTr: "Bir kopya, orijinali kadar değerli midir?",
          },
          {
            id: "c2",
            prompt: "Who owns a city's memory?",
            promptTr: "Bir şehrin hafızası kime aittir?",
          },
          {
            id: "c3",
            prompt: "Beauty or function?",
            promptTr: "Güzellik mi, işlev mi?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Sentiment does not hold up a roof",
          speakWhenDoneTr: "Duygusallık bir çatıyı ayakta tutmaz.",
          words: [
            {
              answer: "sentiment",
              letters: ["e", "t", "s", "n", "i", "t", "m", "n", "e"],
            },
            { answer: "does", letters: ["e", "s", "o", "d"] },
            { answer: "not", letters: ["o", "t", "n"] },
            { answer: "hold", letters: ["l", "d", "o", "h"] },
            { answer: "up", letters: ["p", "u"] },
            { answer: "a", letters: ["a"] },
            { answer: "roof", letters: ["o", "o", "r", "f"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "We could preserve the old facade",
          speakWhenDoneTr: "Eski ön cepheyi koruyabiliriz.",
          words: [
            { answer: "we", letters: ["e", "w"] },
            { answer: "could", letters: ["c", "u", "d", "l", "o"] },
            {
              answer: "preserve",
              letters: ["s", "p", "e", "e", "v", "e", "r", "r"],
            },
            { answer: "the", letters: ["h", "e", "t"] },
            { answer: "old", letters: ["d", "l", "o"] },
            { answer: "facade", letters: ["e", "a", "f", "c", "a", "d"] },
          ],
        },
      ],
    },
  },
  {
    id: "c1-speaking-opening-up",
    level: "C1",
    title: "Terapistle İlk Seans",
    titleEn: "Opening Up",
    summaryTr: "Mükemmeliyetçilik üzerine içten bir görüşme.",
    glossary: {
      adequately: "yeterince iyi",
      debt: "borç",
      knots: "düğümlenir",
      merely: "yalnızca",
      rationally: "mantıken",
      uneasy: "huzursuz",
    },
    model: {
      contactName: "Counsellor Miles",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "17:00",
          text: "You mentioned that praise makes you uneasy. Could you say more about that?",
          textTr:
            "Övgünün sizi huzursuz ettiğini söylediniz. Bunu biraz açar mısınız?",
        },
        {
          id: "m2",
          sender: "me",
          time: "17:01",
          text: "It feels like a debt, as though I'll now have to do even better next time.",
          textTr:
            "Bir borç gibi geliyor, sanki bir dahaki sefere daha da iyisini yapmak zorundaymışım gibi.",
        },
        {
          id: "m3",
          sender: "them",
          time: "17:02",
          text: "Whose voice do you hear when you think that?",
          textTr: "Bunu düşündüğünüzde kimin sesini duyuyorsunuz?",
        },
        {
          id: "m4",
          sender: "me",
          time: "17:03",
          text: "Probably my own by now, though it used to belong to a piano teacher.",
          textTr:
            "Muhtemelen artık kendi sesimi, gerçi eskiden bir piyano öğretmenine aitti.",
        },
        {
          id: "m5",
          sender: "them",
          time: "17:04",
          text: "What would happen if you did something merely adequately?",
          textTr: "Bir şeyi yalnızca yeterince iyi yapsanız ne olurdu?",
        },
        {
          id: "m6",
          sender: "me",
          time: "17:05",
          text: "Rationally, nothing. But my stomach knots just hearing the question.",
          textTr:
            "Mantıken hiçbir şey. Ama soruyu duymak bile mideme kramp sokuyor.",
        },
      ],
    },
    practice: {
      wheel: {
        id: "wheel-1",
        instruction:
          "Spin the wheel and speak about the topic for two minutes.",
        instructionTr: "Çarkı çevir ve çıkan bölüm hakkında 2 dakika konuş.",
        items: [
          {
            id: "p1",
            prompt: "Is perfectionism a strength or a burden?",
            promptTr: "Mükemmeliyetçilik bir güç mü, yük mü?",
          },
          {
            id: "p2",
            prompt: "How do you respond to compliments?",
            promptTr: "İltifatlara nasıl karşılık verirsin?",
          },
          {
            id: "p3",
            prompt: "Whose approval matters most to you?",
            promptTr: "En çok kimin onayı senin için önemli?",
          },
          {
            id: "p4",
            prompt: "How has your inner voice changed over time?",
            promptTr: "İç sesin zamanla nasıl değişti?",
          },
        ],
        hint: "Her bölüm için önce kısa not al, sonra yüksek sesle konuş.",
      },
      openBox: {
        id: "box-1",
        instruction: "Open a box and speak about the topic for two minutes.",
        instructionTr:
          "Bir kutuya dokun; çıkan bölüm hakkında mikrofonla 2 dakika konuş.",
        items: [
          {
            id: "b1",
            prompt: "Encourage someone to seek professional help.",
            promptTr: "Birini profesyonel yardım almaya teşvik et.",
          },
          {
            id: "b2",
            prompt: "Describe a feeling without naming it.",
            promptTr: "Bir duyguyu adını söylemeden anlat.",
          },
          {
            id: "b3",
            prompt: "Comfort a friend who feels like a failure.",
            promptTr: "Kendini başarısız hisseden bir arkadaşını teselli et.",
          },
        ],
        hint: "Kutuları sırayla veya rastgele açabilirsin.",
      },
      randomCards: {
        id: "cards-1",
        instruction:
          "Shuffle the deck, deal a card and speak about the prompt.",
        instructionTr:
          "Desteye dokun; çıkan bölüm hakkında mikrofonla 2 dakika konuş.",
        items: [
          {
            id: "c1",
            prompt: "Is there still a stigma around therapy?",
            promptTr: "Terapi konusunda hâlâ bir damgalama var mı?",
          },
          {
            id: "c2",
            prompt: "Can friends replace therapists?",
            promptTr: "Arkadaşlar terapistlerin yerini tutabilir mi?",
          },
          {
            id: "c3",
            prompt: "Is good enough really good enough?",
            promptTr: "Yeterince iyi, gerçekten yeterli midir?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Praise feels like a debt to me",
          speakWhenDoneTr: "Övgü bana bir borç gibi geliyor.",
          words: [
            { answer: "praise", letters: ["p", "a", "r", "s", "e", "i"] },
            { answer: "feels", letters: ["s", "e", "f", "e", "l"] },
            { answer: "like", letters: ["e", "k", "l", "i"] },
            { answer: "a", letters: ["a"] },
            { answer: "debt", letters: ["d", "t", "e", "b"] },
            { answer: "to", letters: ["o", "t"] },
            { answer: "me", letters: ["e", "m"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Whose voice do you hear",
          speakWhenDoneTr: "Kimin sesini duyuyorsun?",
          words: [
            { answer: "whose", letters: ["o", "w", "h", "e", "s"] },
            { answer: "voice", letters: ["e", "i", "c", "o", "v"] },
            { answer: "do", letters: ["o", "d"] },
            { answer: "you", letters: ["u", "o", "y"] },
            { answer: "hear", letters: ["e", "r", "h", "a"] },
          ],
        },
      ],
    },
  },
  {
    id: "c1-speaking-explaining-the-unexplainable",
    level: "C1",
    title: "Bilim İletişimi",
    titleEn: "Explaining the Unexplainable",
    summaryTr: "Karmaşık bir araştırmayı sadeleştirme üzerine tartışma.",
    glossary: {
      accurate: "doğru, isabetli",
      anxious: "endişeli",
      distort: "çarpıtmak",
      draft: "taslak",
      dumbing: "(dumbing down) seviyeyi düşürme",
      findings: "bulgular",
      nodded: "(nodded off) uyuyakaldı",
    },
    model: {
      contactName: "Editor Graham",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "10:52",
          text: "Your draft is accurate, but I nodded off by the second paragraph.",
          textTr: "Taslağın doğru ama ikinci paragrafta uyuyakaldım.",
        },
        {
          id: "m2",
          sender: "me",
          time: "10:54",
          text: "Ouch. I was afraid that simplifying it would distort the findings.",
          textTr: "Ah. Sadeleştirmenin bulguları çarpıtacağından korktum.",
        },
        {
          id: "m3",
          sender: "them",
          time: "10:55",
          text: "Simplifying isn't dumbing down. Who is this actually for?",
          textTr:
            "Sadeleştirmek, seviyeyi düşürmek değildir. Bu gerçekte kimin için?",
        },
        {
          id: "m4",
          sender: "me",
          time: "10:56",
          text: "Patients, ideally, who are understandably anxious about the side effects.",
          textTr:
            "İdeal olarak, yan etkiler konusunda haklı olarak endişelenen hastalar için.",
        },
        {
          id: "m5",
          sender: "them",
          time: "10:58",
          text: "Then open with their question rather than your method.",
          textTr: "O zaman kendi yönteminle değil, onların sorusuyla başla.",
        },
        {
          id: "m6",
          sender: "me",
          time: "10:59",
          text: "So something like: will this treatment make me feel worse before I feel better?",
          textTr:
            "Yani şöyle bir şey mi: Bu tedavi, iyileşmeden önce beni daha kötü hissettirecek mi?",
        },
      ],
    },
    practice: {
      wheel: {
        id: "wheel-1",
        instruction:
          "Spin the wheel and speak about the topic for two minutes.",
        instructionTr: "Çarkı çevir ve çıkan bölüm hakkında 2 dakika konuş.",
        items: [
          {
            id: "p1",
            prompt: "Which scientific idea fascinates you?",
            promptTr: "Hangi bilimsel fikir seni büyülüyor?",
          },
          {
            id: "p2",
            prompt: "Why do experts struggle to explain things simply?",
            promptTr: "Uzmanlar neden basitçe açıklamakta zorlanır?",
          },
          {
            id: "p3",
            prompt: "How do you judge whether research is reliable?",
            promptTr:
              "Bir araştırmanın güvenilir olup olmadığını nasıl anlarsın?",
          },
          {
            id: "p4",
            prompt: "Describe a teacher who made a hard subject clear.",
            promptTr: "Zor bir konuyu anlaşılır kılan bir öğretmeni anlat.",
          },
        ],
        hint: "Her bölüm için önce kısa not al, sonra yüksek sesle konuş.",
      },
      openBox: {
        id: "box-1",
        instruction: "Open a box and speak about the topic for two minutes.",
        instructionTr:
          "Bir kutuya dokun; çıkan bölüm hakkında mikrofonla 2 dakika konuş.",
        items: [
          {
            id: "b1",
            prompt: "Explain gravity to a six-year-old.",
            promptTr: "Yerçekimini altı yaşındaki bir çocuğa açıkla.",
          },
          {
            id: "b2",
            prompt: "Explain your job without using technical words.",
            promptTr: "Teknik sözcük kullanmadan işini anlat.",
          },
          {
            id: "b3",
            prompt: "Give tactful feedback on a dull presentation.",
            promptTr: "Sıkıcı bir sunuma incelikli geri bildirim ver.",
          },
        ],
        hint: "Kutuları sırayla veya rastgele açabilirsin.",
      },
      randomCards: {
        id: "cards-1",
        instruction:
          "Shuffle the deck, deal a card and speak about the prompt.",
        instructionTr:
          "Desteye dokun; çıkan bölüm hakkında mikrofonla 2 dakika konuş.",
        items: [
          {
            id: "c1",
            prompt: "Does simplifying always distort?",
            promptTr: "Sadeleştirmek her zaman çarpıtır mı?",
          },
          {
            id: "c2",
            prompt: "Should scientists take part in politics?",
            promptTr: "Bilim insanları siyasete katılmalı mı?",
          },
          {
            id: "c3",
            prompt: "Do metaphors help or mislead?",
            promptTr: "Metaforlar yardımcı mı olur, yanıltır mı?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Open with their question and not your method",
          speakWhenDoneTr: "Yönteminle değil, onların sorusuyla başla.",
          words: [
            { answer: "open", letters: ["p", "o", "e", "n"] },
            { answer: "with", letters: ["t", "w", "h", "i"] },
            { answer: "their", letters: ["r", "e", "h", "t", "i"] },
            {
              answer: "question",
              letters: ["u", "e", "q", "o", "i", "s", "n", "t"],
            },
            { answer: "and", letters: ["a", "d", "n"] },
            { answer: "not", letters: ["n", "t", "o"] },
            { answer: "your", letters: ["y", "r", "o", "u"] },
            { answer: "method", letters: ["e", "m", "h", "o", "t", "d"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Simplifying is not the same as dumbing down",
          speakWhenDoneTr:
            "Sadeleştirmek, seviyeyi düşürmekle aynı şey değildir.",
          words: [
            {
              answer: "simplifying",
              letters: ["i", "p", "l", "g", "i", "m", "n", "i", "f", "y", "s"],
            },
            { answer: "is", letters: ["s", "i"] },
            { answer: "not", letters: ["n", "t", "o"] },
            { answer: "the", letters: ["e", "t", "h"] },
            { answer: "same", letters: ["m", "e", "a", "s"] },
            { answer: "as", letters: ["s", "a"] },
            { answer: "dumbing", letters: ["g", "m", "d", "u", "n", "b", "i"] },
            { answer: "down", letters: ["n", "d", "o", "w"] },
          ],
        },
      ],
    },
  },
  {
    id: "c1-speaking-the-family-heirloom",
    level: "C1",
    title: "Miras Kavgası",
    titleEn: "The Family Heirloom",
    summaryTr: "Aile yadigârı üzerine duygusal ve hassas bir konuşma.",
    glossary: {
      diplomacy: "diplomasi",
      heartbreaking: "yürek burkucu",
      implied: "ima etti",
      proceeds: "elde edilen gelir",
      split: "bölüşmek",
      truthful: "doğru sözlü",
    },
    model: {
      contactName: "Cousin Edmund",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "14:00",
          text: "Grandmother always implied that the clock would come to me.",
          textTr: "Büyükannem saatin bana kalacağını hep ima ederdi.",
        },
        {
          id: "m2",
          sender: "me",
          time: "14:01",
          text: "She implied that to all of us, Edmund. It was her idea of diplomacy.",
          textTr:
            "Bunu hepimize ima etti Edmund. Onun diplomasi anlayışı buydu.",
        },
        {
          id: "m3",
          sender: "them",
          time: "14:02",
          text: "I suppose we could sell it and split the proceeds.",
          textTr: "Sanırım satıp geliri paylaşabiliriz.",
        },
        {
          id: "m4",
          sender: "me",
          time: "14:04",
          text: "I'd find that heartbreaking. It has never been about the money for me.",
          textTr:
            "Bu benim için yürek burkucu olurdu. Benim derdim hiçbir zaman para olmadı.",
        },
        {
          id: "m5",
          sender: "them",
          time: "14:05",
          text: "Nor for me, if I'm truthful. I just want something she touched every day.",
          textTr:
            "Doğrusu benim de değil. Sadece her gün dokunduğu bir şey istiyorum.",
        },
        {
          id: "m6",
          sender: "me",
          time: "14:07",
          text: "Then let it move between our houses every year. She'd have laughed at that.",
          textTr:
            "O zaman her yıl evlerimiz arasında yer değiştirsin. Buna gülerdi.",
        },
      ],
    },
    practice: {
      wheel: {
        id: "wheel-1",
        instruction:
          "Spin the wheel and speak about the topic for two minutes.",
        instructionTr: "Çarkı çevir ve çıkan bölüm hakkında 2 dakika konuş.",
        items: [
          {
            id: "p1",
            prompt:
              "Which object in your family has the greatest emotional value?",
            promptTr: "Ailendeki hangi eşyanın manevi değeri en büyük?",
          },
          {
            id: "p2",
            prompt: "Why does inheritance divide families?",
            promptTr: "Miras aileleri neden böler?",
          },
          {
            id: "p3",
            prompt: "What would you like to leave behind?",
            promptTr: "Geride ne bırakmak istersin?",
          },
          {
            id: "p4",
            prompt: "How does your family settle disagreements?",
            promptTr: "Ailen anlaşmazlıkları nasıl çözer?",
          },
        ],
        hint: "Her bölüm için önce kısa not al, sonra yüksek sesle konuş.",
      },
      openBox: {
        id: "box-1",
        instruction: "Open a box and speak about the topic for two minutes.",
        instructionTr:
          "Bir kutuya dokun; çıkan bölüm hakkında mikrofonla 2 dakika konuş.",
        items: [
          {
            id: "b1",
            prompt: "Suggest a creative solution to a family dispute.",
            promptTr: "Bir aile anlaşmazlığına yaratıcı bir çözüm öner.",
          },
          {
            id: "b2",
            prompt: "Tell the story of an heirloom.",
            promptTr: "Bir aile yadigârının hikâyesini anlat.",
          },
          {
            id: "b3",
            prompt: "Refuse to discuss money at a sad moment.",
            promptTr: "Üzücü bir anda para konuşmayı reddet.",
          },
        ],
        hint: "Kutuları sırayla veya rastgele açabilirsin.",
      },
      randomCards: {
        id: "cards-1",
        instruction:
          "Shuffle the deck, deal a card and speak about the prompt.",
        instructionTr:
          "Desteye dokun; çıkan bölüm hakkında mikrofonla 2 dakika konuş.",
        items: [
          {
            id: "c1",
            prompt: "Should wealth be inherited at all?",
            promptTr: "Servet miras kalmalı mı?",
          },
          {
            id: "c2",
            prompt: "Do objects keep people alive?",
            promptTr: "Eşyalar insanları yaşatır mı?",
          },
          {
            id: "c3",
            prompt: "Is equal always fair?",
            promptTr: "Eşit olan her zaman adil midir?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "It was never about the money",
          speakWhenDoneTr: "Mesele hiçbir zaman para olmadı.",
          words: [
            { answer: "it", letters: ["t", "i"] },
            { answer: "was", letters: ["a", "s", "w"] },
            { answer: "never", letters: ["r", "v", "e", "e", "n"] },
            { answer: "about", letters: ["a", "o", "b", "u", "t"] },
            { answer: "the", letters: ["e", "t", "h"] },
            { answer: "money", letters: ["n", "e", "o", "m", "y"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "She touched this clock every day",
          speakWhenDoneTr: "Bu saate her gün dokunurdu.",
          words: [
            { answer: "she", letters: ["h", "e", "s"] },
            { answer: "touched", letters: ["d", "t", "o", "e", "h", "c", "u"] },
            { answer: "this", letters: ["t", "h", "s", "i"] },
            { answer: "clock", letters: ["k", "l", "c", "o", "c"] },
            { answer: "every", letters: ["v", "e", "e", "y", "r"] },
            { answer: "day", letters: ["y", "a", "d"] },
          ],
        },
      ],
    },
  },
  {
    id: "c1-speaking-facing-the-press",
    level: "C1",
    title: "Kriz İletişimi",
    titleEn: "Facing the Press",
    summaryTr: "Bir kriz sonrası açıklama metnini hazırlama.",
    glossary: {
      backfire: "geri tepmek",
      backfires: "geri teper",
      bold: "cesur",
      cowardice: "korkaklık",
      evasion: "kaçamak, geçiştirme",
      liability: "hukuki sorumluluk",
      objections: "itirazlar",
      passive: "edilgen yapı",
      statement: "açıklama",
    },
    model: {
      contactName: "Press Officer Dale",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "14:38",
          text: "The statement says mistakes were made. Any objections?",
          textTr: "Açıklamada hatalar yapıldı deniyor. İtirazı olan?",
        },
        {
          id: "m2",
          sender: "me",
          time: "14:40",
          text: "A big one. It sounds as if the mistakes made themselves.",
          textTr:
            "Hem de büyük bir itirazım var. Hatalar kendi kendine olmuş gibi duruyor.",
        },
        {
          id: "m3",
          sender: "them",
          time: "14:42",
          text: "Legal insisted on the passive to limit our liability.",
          textTr:
            "Hukuk birimi sorumluluğumuzu sınırlamak için edilgen yapıda ısrar etti.",
        },
        {
          id: "m4",
          sender: "me",
          time: "14:44",
          text: "And the public will read it as cowardice. Say we failed, and say how we'll fix it.",
          textTr:
            "Halk da bunu korkaklık olarak okuyacak. Başarısız olduğumuzu ve nasıl düzelteceğimizi söyleyin.",
        },
        {
          id: "m5",
          sender: "them",
          time: "14:45",
          text: "That's bold. What if it backfires?",
          textTr: "Bu cesurca. Ya geri teperse?",
        },
        {
          id: "m6",
          sender: "me",
          time: "14:46",
          text: "Evasion will backfire harder, only a week later and with worse headlines.",
          textTr:
            "Kaçamak yapmak daha fena geri teper, hem de bir hafta sonra ve daha kötü manşetlerle.",
        },
      ],
    },
    practice: {
      wheel: {
        id: "wheel-1",
        instruction:
          "Spin the wheel and speak about the topic for two minutes.",
        instructionTr: "Çarkı çevir ve çıkan bölüm hakkında 2 dakika konuş.",
        items: [
          {
            id: "p1",
            prompt: "What makes an apology sincere?",
            promptTr: "Bir özrü içten kılan nedir?",
          },
          {
            id: "p2",
            prompt: "Which company handled a crisis well or badly?",
            promptTr: "Hangi şirket bir krizi iyi veya kötü yönetti?",
          },
          {
            id: "p3",
            prompt: "How do politicians avoid answering questions?",
            promptTr: "Siyasetçiler soruları nasıl geçiştirir?",
          },
          {
            id: "p4",
            prompt: "Should leaders show weakness?",
            promptTr: "Liderler zayıflık göstermeli mi?",
          },
        ],
        hint: "Her bölüm için önce kısa not al, sonra yüksek sesle konuş.",
      },
      openBox: {
        id: "box-1",
        instruction: "Open a box and speak about the topic for two minutes.",
        instructionTr:
          "Bir kutuya dokun; çıkan bölüm hakkında mikrofonla 2 dakika konuş.",
        items: [
          {
            id: "b1",
            prompt: "Make a public apology on behalf of a company.",
            promptTr: "Bir şirket adına kamuya özür dile.",
          },
          {
            id: "b2",
            prompt: "You are a journalist. Press for a clear answer.",
            promptTr: "Sen gazetecisin. Net bir cevap için ısrar et.",
          },
          {
            id: "b3",
            prompt: "Calm worried customers after a data leak.",
            promptTr:
              "Veri sızıntısından sonra endişeli müşterileri sakinleştir.",
          },
        ],
        hint: "Kutuları sırayla veya rastgele açabilirsin.",
      },
      randomCards: {
        id: "cards-1",
        instruction:
          "Shuffle the deck, deal a card and speak about the prompt.",
        instructionTr:
          "Desteye dokun; çıkan bölüm hakkında mikrofonla 2 dakika konuş.",
        items: [
          {
            id: "c1",
            prompt: "Is any publicity good publicity?",
            promptTr: "Reklamın iyisi kötüsü olmaz mı?",
          },
          {
            id: "c2",
            prompt: "Do we forgive honest mistakes?",
            promptTr: "Dürüstçe kabul edilen hataları affeder miyiz?",
          },
          {
            id: "c3",
            prompt: "Should lawyers write apologies?",
            promptTr: "Özürleri avukatlar mı yazmalı?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Say that we failed and how we will fix it",
          speakWhenDoneTr:
            "Başarısız olduğumuzu ve nasıl düzelteceğimizi söyle.",
          words: [
            { answer: "say", letters: ["a", "y", "s"] },
            { answer: "that", letters: ["h", "t", "a", "t"] },
            { answer: "we", letters: ["e", "w"] },
            { answer: "failed", letters: ["l", "f", "i", "d", "a", "e"] },
            { answer: "and", letters: ["a", "d", "n"] },
            { answer: "how", letters: ["w", "o", "h"] },
            { answer: "we", letters: ["e", "w"] },
            { answer: "will", letters: ["w", "l", "i", "l"] },
            { answer: "fix", letters: ["x", "f", "i"] },
            { answer: "it", letters: ["t", "i"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "The mistakes did not make themselves",
          speakWhenDoneTr: "Hatalar kendi kendine olmadı.",
          words: [
            { answer: "the", letters: ["e", "h", "t"] },
            {
              answer: "mistakes",
              letters: ["k", "t", "m", "s", "s", "i", "e", "a"],
            },
            { answer: "did", letters: ["d", "d", "i"] },
            { answer: "not", letters: ["n", "t", "o"] },
            { answer: "make", letters: ["k", "m", "e", "a"] },
            {
              answer: "themselves",
              letters: ["s", "s", "t", "l", "e", "m", "e", "v", "h", "e"],
            },
          ],
        },
      ],
    },
  },
  {
    id: "c1-speaking-a-matter-of-tone",
    level: "C1",
    title: "Çevirmenin Seçimi",
    titleEn: "A Matter of Tone",
    summaryTr: "Bir romanın çevirisinde üslup kararlarını savunma.",
    glossary: {
      balk: "(balk at) karşı çıkmak",
      betrayal: "ihanet",
      coined: "(sözcük) türettim",
      dates: "eskir",
      granted: "kabul, doğru",
      pun: "kelime oyunu",
      sacrificed: "feda ettim",
      swears: "küfreder",
    },
    model: {
      contactName: "Publisher Laurent",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "14:10",
          text: "Reviewers may balk at the slang you've given the old sailor.",
          textTr:
            "Eleştirmenler yaşlı denizciye verdiğin argoya karşı çıkabilir.",
        },
        {
          id: "m2",
          sender: "me",
          time: "14:12",
          text: "He swears like a dockworker in the original. A polite sailor would be a betrayal.",
          textTr:
            "Orijinalinde liman işçisi gibi küfrediyor. Kibar bir denizci ihanet olurdu.",
        },
        {
          id: "m3",
          sender: "them",
          time: "14:14",
          text: "Granted, but slang dates terribly. In ten years he'll sound ridiculous.",
          textTr: "Kabul, ama argo çok çabuk eskir. On yıl sonra gülünç gelir.",
        },
        {
          id: "m4",
          sender: "me",
          time: "14:15",
          text: "That's why I coined a few expressions instead of borrowing current ones.",
          textTr:
            "Bu yüzden güncel olanları ödünç almak yerine birkaç ifade türettim.",
        },
        {
          id: "m5",
          sender: "them",
          time: "14:16",
          text: "Clever. And the pun in chapter nine?",
          textTr: "Zekice. Peki dokuzuncu bölümdeki kelime oyunu?",
        },
        {
          id: "m6",
          sender: "me",
          time: "14:18",
          text: "Untranslatable, so I sacrificed it and planted a different joke two pages later.",
          textTr:
            "Çevrilemez, bu yüzden onu feda edip iki sayfa sonraya başka bir espri yerleştirdim.",
        },
      ],
    },
    practice: {
      wheel: {
        id: "wheel-1",
        instruction:
          "Spin the wheel and speak about the topic for two minutes.",
        instructionTr: "Çarkı çevir ve çıkan bölüm hakkında 2 dakika konuş.",
        items: [
          {
            id: "p1",
            prompt: "Is a translator also an author?",
            promptTr: "Çevirmen aynı zamanda bir yazar mıdır?",
          },
          {
            id: "p2",
            prompt: "Which Turkish expression defies translation?",
            promptTr: "Hangi Türkçe ifade çeviriye direnir?",
          },
          {
            id: "p3",
            prompt: "Do you prefer dubbed or subtitled films?",
            promptTr:
              "Dublajlı filmleri mi, altyazılı filmleri mi tercih edersin?",
          },
          {
            id: "p4",
            prompt: "How does slang change between generations?",
            promptTr: "Argo kuşaklar arasında nasıl değişir?",
          },
        ],
        hint: "Her bölüm için önce kısa not al, sonra yüksek sesle konuş.",
      },
      openBox: {
        id: "box-1",
        instruction: "Open a box and speak about the topic for two minutes.",
        instructionTr:
          "Bir kutuya dokun; çıkan bölüm hakkında mikrofonla 2 dakika konuş.",
        items: [
          {
            id: "b1",
            prompt: "Defend a creative decision to your editor.",
            promptTr: "Yaratıcı bir kararı editörüne karşı savun.",
          },
          {
            id: "b2",
            prompt: "Explain a joke from your language.",
            promptTr: "Kendi dilinden bir espriyi açıkla.",
          },
          {
            id: "b3",
            prompt: "Describe a character only through how they speak.",
            promptTr: "Bir karakteri sadece konuşma tarzıyla anlat.",
          },
        ],
        hint: "Kutuları sırayla veya rastgele açabilirsin.",
      },
      randomCards: {
        id: "cards-1",
        instruction:
          "Shuffle the deck, deal a card and speak about the prompt.",
        instructionTr:
          "Desteye dokun; çıkan bölüm hakkında mikrofonla 2 dakika konuş.",
        items: [
          {
            id: "c1",
            prompt: "Can a translation surpass the original?",
            promptTr: "Bir çeviri orijinalini aşabilir mi?",
          },
          {
            id: "c2",
            prompt: "Will machines translate poetry?",
            promptTr: "Makineler şiir çevirebilecek mi?",
          },
          {
            id: "c3",
            prompt: "Is being faithful the same as being literal?",
            promptTr: "Sadık olmak, birebir çevirmekle aynı şey mi?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "A polite sailor would be a betrayal",
          speakWhenDoneTr: "Kibar bir denizci ihanet olurdu.",
          words: [
            { answer: "a", letters: ["a"] },
            { answer: "polite", letters: ["i", "o", "p", "e", "t", "l"] },
            { answer: "sailor", letters: ["i", "l", "r", "s", "o", "a"] },
            { answer: "would", letters: ["u", "d", "o", "l", "w"] },
            { answer: "be", letters: ["e", "b"] },
            { answer: "a", letters: ["a"] },
            {
              answer: "betrayal",
              letters: ["l", "a", "t", "b", "y", "r", "a", "e"],
            },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Slang dates very quickly",
          speakWhenDoneTr: "Argo çok çabuk eskir.",
          words: [
            { answer: "slang", letters: ["s", "a", "g", "l", "n"] },
            { answer: "dates", letters: ["s", "a", "d", "e", "t"] },
            { answer: "very", letters: ["y", "e", "v", "r"] },
            { answer: "quickly", letters: ["y", "i", "l", "q", "c", "u", "k"] },
          ],
        },
      ],
    },
  },
  {
    id: "c1-speaking-reasonable-doubt",
    level: "C1",
    title: "Jüri Müzakeresi",
    titleEn: "Reasonable Doubt",
    summaryTr: "Kanıtları tartarak karar verme üzerine gergin bir sohbet.",
    glossary: {
      evidence: "kanıt",
      fingerprints: "parmak izleri",
      guilt: "suçluluk",
      guilty: "suçlu",
      innocent: "masum",
      odd: "garip",
    },
    model: {
      contactName: "Juror Whitman",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "09:21",
          text: "He was seen running from the building. What more do you want?",
          textTr: "Binadan kaçarken görüldü. Daha ne istiyorsun?",
        },
        {
          id: "m2",
          sender: "me",
          time: "09:22",
          text: "I'd run too if an alarm went off. Running isn't evidence of guilt.",
          textTr:
            "Alarm çalsa ben de kaçardım. Kaçmak suçluluk kanıtı değildir.",
        },
        {
          id: "m3",
          sender: "them",
          time: "09:23",
          text: "And his fingerprints on the drawer?",
          textTr: "Peki çekmecedeki parmak izleri?",
        },
        {
          id: "m4",
          sender: "me",
          time: "09:25",
          text: "He worked there for four years. It would be odd if there weren't any.",
          textTr: "Orada dört yıl çalıştı. Hiç olmasaydı garip olurdu.",
        },
        {
          id: "m5",
          sender: "them",
          time: "09:26",
          text: "So you're saying he's innocent?",
          textTr: "Yani masum olduğunu mu söylüyorsun?",
        },
        {
          id: "m6",
          sender: "me",
          time: "09:27",
          text: "I'm saying we haven't been shown that he's guilty, and that's the only question.",
          textTr:
            "Suçlu olduğunun bize gösterilmediğini söylüyorum ve tek mesele de bu.",
        },
      ],
    },
    practice: {
      wheel: {
        id: "wheel-1",
        instruction:
          "Spin the wheel and speak about the topic for two minutes.",
        instructionTr: "Çarkı çevir ve çıkan bölüm hakkında 2 dakika konuş.",
        items: [
          {
            id: "p1",
            prompt: "Could you judge a stranger fairly?",
            promptTr: "Bir yabancıyı adil biçimde yargılayabilir misin?",
          },
          {
            id: "p2",
            prompt: "How reliable are first impressions?",
            promptTr: "İlk izlenimler ne kadar güvenilirdir?",
          },
          {
            id: "p3",
            prompt: "Have you ever jumped to the wrong conclusion?",
            promptTr: "Hiç yanlış bir sonuca vardın mı?",
          },
          {
            id: "p4",
            prompt: "Is it worse to punish the innocent or to free the guilty?",
            promptTr:
              "Masumu cezalandırmak mı, suçluyu serbest bırakmak mı daha kötü?",
          },
        ],
        hint: "Her bölüm için önce kısa not al, sonra yüksek sesle konuş.",
      },
      openBox: {
        id: "box-1",
        instruction: "Open a box and speak about the topic for two minutes.",
        instructionTr:
          "Bir kutuya dokun; çıkan bölüm hakkında mikrofonla 2 dakika konuş.",
        items: [
          {
            id: "b1",
            prompt: "Challenge a group that has already decided.",
            promptTr: "Çoktan karar vermiş bir gruba karşı çık.",
          },
          {
            id: "b2",
            prompt: "Weigh the evidence for and against a claim.",
            promptTr: "Bir iddianın lehine ve aleyhine kanıtları tart.",
          },
          {
            id: "b3",
            prompt: "Change your mind out loud.",
            promptTr: "Fikrini sesli düşünerek değiştir.",
          },
        ],
        hint: "Kutuları sırayla veya rastgele açabilirsin.",
      },
      randomCards: {
        id: "cards-1",
        instruction:
          "Shuffle the deck, deal a card and speak about the prompt.",
        instructionTr:
          "Desteye dokun; çıkan bölüm hakkında mikrofonla 2 dakika konuş.",
        items: [
          {
            id: "c1",
            prompt: "Should ordinary citizens decide trials?",
            promptTr: "Davalara sıradan vatandaşlar mı karar vermeli?",
          },
          {
            id: "c2",
            prompt: "Does group pressure affect you?",
            promptTr: "Grup baskısı seni etkiler mi?",
          },
          {
            id: "c3",
            prompt: "Can justice ever be perfect?",
            promptTr: "Adalet hiç kusursuz olabilir mi?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Running is not evidence of guilt",
          speakWhenDoneTr: "Kaçmak suçluluk kanıtı değildir.",
          words: [
            { answer: "running", letters: ["n", "u", "n", "g", "n", "i", "r"] },
            { answer: "is", letters: ["s", "i"] },
            { answer: "not", letters: ["o", "n", "t"] },
            {
              answer: "evidence",
              letters: ["v", "i", "e", "d", "n", "e", "e", "c"],
            },
            { answer: "of", letters: ["f", "o"] },
            { answer: "guilt", letters: ["i", "l", "g", "t", "u"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "That is the only question we must answer",
          speakWhenDoneTr: "Yanıtlamamız gereken tek soru bu.",
          words: [
            { answer: "that", letters: ["t", "a", "h", "t"] },
            { answer: "is", letters: ["s", "i"] },
            { answer: "the", letters: ["t", "e", "h"] },
            { answer: "only", letters: ["l", "o", "n", "y"] },
            {
              answer: "question",
              letters: ["i", "o", "e", "t", "n", "u", "q", "s"],
            },
            { answer: "we", letters: ["e", "w"] },
            { answer: "must", letters: ["m", "t", "s", "u"] },
            { answer: "answer", letters: ["n", "a", "r", "e", "w", "s"] },
          ],
        },
      ],
    },
  },
  {
    id: "c1-speaking-leaving-home-for-good",
    level: "C1",
    title: "Beyin Göçü",
    titleEn: "Leaving Home for Good?",
    summaryTr: "Yurt dışında kalma ile geri dönme arasındaki ikilem.",
    glossary: {
      guilt: "suçluluk duygusu",
      joint: "ortak",
      permanent: "kalıcı",
      person: "(in person) bizzat",
      post: "kadro, görev",
      repay: "karşılığını vermek",
      supervise: "danışmanlık yapmak",
      torn: "ikilemde kalmış",
    },
    model: {
      contactName: "Professor Aydin",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "17:11",
          text: "I hear Toronto has offered you a permanent post. Congratulations, I think?",
          textTr:
            "Duyduğuma göre Toronto sana kalıcı bir kadro teklif etmiş. Tebrikler, sanırım?",
        },
        {
          id: "m2",
          sender: "me",
          time: "17:12",
          text: "Thank you, I think! It's everything I wanted, which is why I feel so torn.",
          textTr:
            "Teşekkürler, sanırım! İstediğim her şey bu, zaten o yüzden bu kadar ikilemdeyim.",
        },
        {
          id: "m3",
          sender: "them",
          time: "17:14",
          text: "Is it guilt that's holding you back, or something else?",
          textTr: "Seni tutan şey suçluluk duygusu mu, başka bir şey mi?",
        },
        {
          id: "m4",
          sender: "me",
          time: "17:16",
          text: "My parents aren't getting any younger, and this country paid for my education.",
          textTr:
            "Annemle babam gençleşmiyor ve eğitimimin parasını bu ülke ödedi.",
        },
        {
          id: "m5",
          sender: "them",
          time: "17:18",
          text: "You can repay that in more ways than by being here in person.",
          textTr:
            "Bunun karşılığını burada bizzat bulunmaktan başka yollarla da verebilirsin.",
        },
        {
          id: "m6",
          sender: "me",
          time: "17:19",
          text: "Perhaps. Would you supervise a joint programme if I set one up from there?",
          textTr:
            "Belki. Oradan ortak bir program kursam danışmanlığını yapar mısınız?",
        },
      ],
    },
    practice: {
      wheel: {
        id: "wheel-1",
        instruction:
          "Spin the wheel and speak about the topic for two minutes.",
        instructionTr: "Çarkı çevir ve çıkan bölüm hakkında 2 dakika konuş.",
        items: [
          {
            id: "p1",
            prompt: "What would make you leave your country permanently?",
            promptTr: "Ülkenden kalıcı olarak ayrılmana ne sebep olurdu?",
          },
          {
            id: "p2",
            prompt: "What do we owe the place that raised us?",
            promptTr: "Bizi yetiştiren yere ne borçluyuz?",
          },
          {
            id: "p3",
            prompt: "How does migration affect those who stay?",
            promptTr: "Göç, geride kalanları nasıl etkiler?",
          },
          {
            id: "p4",
            prompt: "Where do you feel most at home?",
            promptTr: "Kendini en çok nerede evinde hissedersin?",
          },
        ],
        hint: "Her bölüm için önce kısa not al, sonra yüksek sesle konuş.",
      },
      openBox: {
        id: "box-1",
        instruction: "Open a box and speak about the topic for two minutes.",
        instructionTr:
          "Bir kutuya dokun; çıkan bölüm hakkında mikrofonla 2 dakika konuş.",
        items: [
          {
            id: "b1",
            prompt: "Advise a friend torn between two countries.",
            promptTr: "İki ülke arasında kalan bir arkadaşına tavsiye ver.",
          },
          {
            id: "b2",
            prompt: "Break the news of a move to your parents.",
            promptTr: "Taşınma haberini ailene ver.",
          },
          {
            id: "b3",
            prompt: "Convince an expert to return home.",
            promptTr: "Bir uzmanı ülkesine dönmeye ikna et.",
          },
        ],
        hint: "Kutuları sırayla veya rastgele açabilirsin.",
      },
      randomCards: {
        id: "cards-1",
        instruction:
          "Shuffle the deck, deal a card and speak about the prompt.",
        instructionTr:
          "Desteye dokun; çıkan bölüm hakkında mikrofonla 2 dakika konuş.",
        items: [
          {
            id: "c1",
            prompt: "Can you belong to two places?",
            promptTr: "İki yere birden ait olunabilir mi?",
          },
          {
            id: "c2",
            prompt: "Should countries compete for talent?",
            promptTr: "Ülkeler yetenek için yarışmalı mı?",
          },
          {
            id: "c3",
            prompt: "Does distance weaken families?",
            promptTr: "Mesafe aileleri zayıflatır mı?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "I feel torn between two countries",
          speakWhenDoneTr: "İki ülke arasında kaldığımı hissediyorum.",
          words: [
            { answer: "i", letters: ["i"] },
            { answer: "feel", letters: ["l", "e", "e", "f"] },
            { answer: "torn", letters: ["t", "n", "o", "r"] },
            { answer: "between", letters: ["e", "t", "e", "b", "e", "n", "w"] },
            { answer: "two", letters: ["t", "o", "w"] },
            {
              answer: "countries",
              letters: ["o", "c", "t", "i", "n", "e", "s", "u", "r"],
            },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "You can repay that in many ways",
          speakWhenDoneTr: "Bunun karşılığını pek çok yolla verebilirsin.",
          words: [
            { answer: "you", letters: ["y", "u", "o"] },
            { answer: "can", letters: ["c", "n", "a"] },
            { answer: "repay", letters: ["p", "e", "y", "r", "a"] },
            { answer: "that", letters: ["h", "a", "t", "t"] },
            { answer: "in", letters: ["n", "i"] },
            { answer: "many", letters: ["n", "y", "a", "m"] },
            { answer: "ways", letters: ["w", "s", "y", "a"] },
          ],
        },
      ],
    },
  },
  {
    id: "c1-speaking-the-case-against-rocky",
    level: "C1",
    title: "Rocky'nin Mahkemesi",
    titleEn: "The Case Against Rocky",
    summaryTr: "Kırılan bir vazo üzerine mizahi, hukuk dilinde bir tartışma.",
    glossary: {
      account: "(account for) açıklamak",
      appeal: "temyiz",
      counsel: "avukat",
      defendant: "sanık",
      lodging: "(lodge an appeal) temyize gitmek",
      objection: "itiraz",
      ordeal: "çile",
      outrageous: "rezalet",
      petals: "taç yapraklar",
      sentences: "mahkûm eder",
      shattered: "paramparça",
      smug: "kendinden memnun",
    },
    model: {
      contactName: "Ömer",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "08:06",
          text: "The defendant was found beside the shattered vase, looking remarkably smug.",
          textTr:
            "Sanık, paramparça vazonun yanında, son derece kendinden memnun bir hâlde bulundu.",
        },
        {
          id: "m2",
          sender: "me",
          time: "08:07",
          text: "Objection! Rocky always looks smug. It's simply the shape of his face.",
          textTr:
            "İtiraz ediyorum! Rocky her zaman kendinden memnun görünür. Yüzünün şekli böyle.",
        },
        {
          id: "m3",
          sender: "them",
          time: "08:08",
          text: "There were petals in his fur, counsel. How do you account for that?",
          textTr:
            "Tüylerinde taç yapraklar vardı avukat hanım. Bunu nasıl açıklıyorsunuz?",
        },
        {
          id: "m4",
          sender: "me",
          time: "08:10",
          text: "He was clearly comforting the flowers after their terrible ordeal.",
          textTr:
            "Belli ki yaşadıkları korkunç çilenin ardından çiçekleri teselli ediyordu.",
        },
        {
          id: "m5",
          sender: "them",
          time: "08:11",
          text: "The court finds him guilty and sentences him to one evening without tuna.",
          textTr:
            "Mahkeme onu suçlu buluyor ve ton balıksız bir akşama mahkûm ediyor.",
        },
        {
          id: "m6",
          sender: "me",
          time: "08:13",
          text: "Outrageous! We shall be lodging an appeal, preferably near the fridge.",
          textTr:
            "Rezalet! Temyize gideceğiz, tercihen buzdolabının yakınında.",
        },
      ],
    },
    practice: {
      wheel: {
        id: "wheel-1",
        instruction:
          "Spin the wheel and speak about the topic for two minutes.",
        instructionTr: "Çarkı çevir ve çıkan bölüm hakkında 2 dakika konuş.",
        items: [
          {
            id: "p1",
            prompt: "Do animals understand when they misbehave?",
            promptTr: "Hayvanlar yaramazlık yaptıklarını anlar mı?",
          },
          {
            id: "p2",
            prompt: "Describe the funniest excuse you have heard.",
            promptTr: "Duyduğun en komik bahaneyi anlat.",
          },
          {
            id: "p3",
            prompt: "How does humour help in family life?",
            promptTr: "Mizah aile hayatına nasıl katkı sağlar?",
          },
          {
            id: "p4",
            prompt: "What was the last thing you broke?",
            promptTr: "En son neyi kırdın?",
          },
        ],
        hint: "Her bölüm için önce kısa not al, sonra yüksek sesle konuş.",
      },
      openBox: {
        id: "box-1",
        instruction: "Open a box and speak about the topic for two minutes.",
        instructionTr:
          "Bir kutuya dokun; çıkan bölüm hakkında mikrofonla 2 dakika konuş.",
        items: [
          {
            id: "b1",
            prompt: "Defend a guilty pet in court.",
            promptTr: "Suçlu bir evcil hayvanı mahkemede savun.",
          },
          {
            id: "b2",
            prompt: "Accuse a household object of a crime.",
            promptTr: "Bir ev eşyasını bir suçla itham et.",
          },
          {
            id: "b3",
            prompt: "Turn an everyday quarrel into a comedy.",
            promptTr: "Gündelik bir atışmayı komediye dönüştür.",
          },
        ],
        hint: "Kutuları sırayla veya rastgele açabilirsin.",
      },
      randomCards: {
        id: "cards-1",
        instruction:
          "Shuffle the deck, deal a card and speak about the prompt.",
        instructionTr:
          "Desteye dokun; çıkan bölüm hakkında mikrofonla 2 dakika konuş.",
        items: [
          {
            id: "c1",
            prompt: "Is it wrong to talk to animals as if they were people?",
            promptTr: "Hayvanlarla insanmış gibi konuşmak yanlış mı?",
          },
          {
            id: "c2",
            prompt: "Do you laugh at your own mistakes?",
            promptTr: "Kendi hatalarına güler misin?",
          },
          {
            id: "c3",
            prompt: "Is teasing a sign of affection?",
            promptTr: "Takılmak sevgi göstergesi midir?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Rocky always looks smug",
          speakWhenDoneTr: "Rocky her zaman kendinden memnun görünür.",
          words: [
            { answer: "rocky", letters: ["r", "c", "o", "y", "k"] },
            { answer: "always", letters: ["a", "y", "w", "a", "s", "l"] },
            { answer: "looks", letters: ["o", "o", "l", "k", "s"] },
            { answer: "smug", letters: ["s", "g", "m", "u"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "The court finds him guilty",
          speakWhenDoneTr: "Mahkeme onu suçlu buluyor.",
          words: [
            { answer: "the", letters: ["e", "h", "t"] },
            { answer: "court", letters: ["t", "u", "o", "r", "c"] },
            { answer: "finds", letters: ["n", "s", "d", "i", "f"] },
            { answer: "him", letters: ["m", "h", "i"] },
            { answer: "guilty", letters: ["t", "g", "u", "y", "i", "l"] },
          ],
        },
      ],
    },
  },
  {
    id: "c1-speaking-when-experts-disagree",
    level: "C1",
    title: "Uyarı Sistemi",
    titleEn: "When Experts Disagree",
    summaryTr: "Belirsizlik altında tahliye kararı alma.",
    glossary: {
      certainties: "kesinlikler",
      dusk: "gün batımı",
      eruption: "yanardağ patlaması",
      evacuate: "tahliye etmek",
      imminent: "çok yakın, eli kulağında",
      probabilities: "olasılıklar",
      roughly: "kabaca",
      tremors: "sarsıntılar",
    },
    model: {
      contactName: "Volcanologist Renzo",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "15:43",
          text: "The tremors have doubled, but that alone doesn't mean an eruption is imminent.",
          textTr:
            "Sarsıntılar iki katına çıktı ama tek başına bu, patlamanın yakın olduğu anlamına gelmez.",
        },
        {
          id: "m2",
          sender: "me",
          time: "15:45",
          text: "I need to decide by dusk whether to move nine thousand people.",
          textTr:
            "Dokuz bin kişiyi taşıyıp taşımayacağıma gün batımına kadar karar vermem gerekiyor.",
        },
        {
          id: "m3",
          sender: "them",
          time: "15:47",
          text: "I can give you probabilities, not certainties. Roughly one in five.",
          textTr:
            "Size kesinlik değil, olasılık verebilirim. Kabaca beşte bir.",
        },
        {
          id: "m4",
          sender: "me",
          time: "15:48",
          text: "If I evacuate and nothing happens, nobody will listen the next time.",
          textTr:
            "Tahliye edersem ve hiçbir şey olmazsa bir dahaki sefere kimse dinlemez.",
        },
        {
          id: "m5",
          sender: "them",
          time: "15:50",
          text: "And if you don't, there may be no next time for some of them.",
          textTr: "Etmezseniz de bazıları için bir dahaki sefer olmayabilir.",
        },
        {
          id: "m6",
          sender: "me",
          time: "15:51",
          text: "Then we evacuate, and I'll explain honestly why we might be wrong.",
          textTr:
            "O hâlde tahliye ediyoruz ve neden yanılıyor olabileceğimizi dürüstçe açıklayacağım.",
        },
      ],
    },
    practice: {
      wheel: {
        id: "wheel-1",
        instruction:
          "Spin the wheel and speak about the topic for two minutes.",
        instructionTr: "Çarkı çevir ve çıkan bölüm hakkında 2 dakika konuş.",
        items: [
          {
            id: "p1",
            prompt: "How do you make decisions with incomplete information?",
            promptTr: "Eksik bilgiyle nasıl karar verirsin?",
          },
          {
            id: "p2",
            prompt: "Would you leave your home because of a warning?",
            promptTr: "Bir uyarı yüzünden evini terk eder miydin?",
          },
          {
            id: "p3",
            prompt: "Why do people ignore warnings?",
            promptTr: "İnsanlar uyarıları neden görmezden gelir?",
          },
          {
            id: "p4",
            prompt: "Describe a risk that you took.",
            promptTr: "Aldığın bir riski anlat.",
          },
        ],
        hint: "Her bölüm için önce kısa not al, sonra yüksek sesle konuş.",
      },
      openBox: {
        id: "box-1",
        instruction: "Open a box and speak about the topic for two minutes.",
        instructionTr:
          "Bir kutuya dokun; çıkan bölüm hakkında mikrofonla 2 dakika konuş.",
        items: [
          {
            id: "b1",
            prompt: "Announce an evacuation calmly.",
            promptTr: "Bir tahliyeyi sakin biçimde duyur.",
          },
          {
            id: "b2",
            prompt: "Explain a probability to an anxious crowd.",
            promptTr: "Endişeli bir kalabalığa bir olasılığı açıkla.",
          },
          {
            id: "b3",
            prompt: "Defend a cautious decision that proved unnecessary.",
            promptTr: "Gereksiz çıkan temkinli bir kararı savun.",
          },
        ],
        hint: "Kutuları sırayla veya rastgele açabilirsin.",
      },
      randomCards: {
        id: "cards-1",
        instruction:
          "Shuffle the deck, deal a card and speak about the prompt.",
        instructionTr:
          "Desteye dokun; çıkan bölüm hakkında mikrofonla 2 dakika konuş.",
        items: [
          {
            id: "c1",
            prompt: "Better safe than sorry?",
            promptTr: "Tedbirli olmak pişman olmaktan iyi midir?",
          },
          {
            id: "c2",
            prompt: "Should leaders admit uncertainty?",
            promptTr: "Liderler belirsizliği kabul etmeli mi?",
          },
          {
            id: "c3",
            prompt: "How much risk is acceptable?",
            promptTr: "Ne kadar risk kabul edilebilir?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "I can give you probabilities and not certainties",
          speakWhenDoneTr: "Size kesinlik değil, olasılık verebilirim.",
          words: [
            { answer: "i", letters: ["i"] },
            { answer: "can", letters: ["n", "c", "a"] },
            { answer: "give", letters: ["g", "e", "v", "i"] },
            { answer: "you", letters: ["o", "u", "y"] },
            {
              answer: "probabilities",
              letters: [
                "i",
                "i",
                "b",
                "s",
                "p",
                "i",
                "l",
                "t",
                "e",
                "a",
                "o",
                "r",
                "b",
              ],
            },
            { answer: "and", letters: ["d", "a", "n"] },
            { answer: "not", letters: ["o", "n", "t"] },
            {
              answer: "certainties",
              letters: ["e", "t", "e", "a", "t", "s", "r", "i", "i", "n", "c"],
            },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Nobody will listen the next time",
          speakWhenDoneTr: "Bir dahaki sefere kimse dinlemez.",
          words: [
            { answer: "nobody", letters: ["o", "n", "y", "o", "d", "b"] },
            { answer: "will", letters: ["l", "w", "i", "l"] },
            { answer: "listen", letters: ["n", "i", "l", "t", "e", "s"] },
            { answer: "the", letters: ["t", "e", "h"] },
            { answer: "next", letters: ["x", "e", "t", "n"] },
            { answer: "time", letters: ["m", "i", "e", "t"] },
          ],
        },
      ],
    },
  },
  {
    id: "c1-speaking-peer-review",
    level: "C1",
    title: "Reddedilen Makale",
    titleEn: "Peer Review",
    summaryTr: "Akademik eleştiriye karşı görüş savunma.",
    glossary: {
      appendix: "ek (bölüm)",
      gladly: "memnuniyetle",
      overlooked: "gözden kaçırmış",
      revised: "gözden geçirilmiş",
      sample: "örneklem",
      sweeping: "aşırı genel",
      tendency: "eğilim",
    },
    model: {
      contactName: "Reviewer Anton",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "12:21",
          text: "Your sample is too small to support such a sweeping conclusion.",
          textTr:
            "Örnekleminiz bu kadar genel bir sonucu desteklemek için çok küçük.",
        },
        {
          id: "m2",
          sender: "me",
          time: "12:22",
          text: "I accept that, which is why the revised version speaks of a tendency, not a rule.",
          textTr:
            "Bunu kabul ediyorum, zaten bu yüzden gözden geçirilmiş sürümde kural değil, eğilimden söz ediliyor.",
        },
        {
          id: "m3",
          sender: "them",
          time: "12:24",
          text: "Even so, you've overlooked an obvious alternative explanation.",
          textTr:
            "Öyle olsa bile bariz bir alternatif açıklamayı gözden kaçırmışsınız.",
        },
        {
          id: "m4",
          sender: "me",
          time: "12:25",
          text: "If you mean income, we controlled for it. It's in the second appendix.",
          textTr:
            "Geliri kastediyorsanız onu kontrol ettik. İkinci ekte yer alıyor.",
        },
        {
          id: "m5",
          sender: "them",
          time: "12:26",
          text: "Ah, so it is. You might want to bring that into the main text.",
          textTr:
            "Ah, gerçekten öyle. Bunu ana metne taşımak isteyebilirsiniz.",
        },
        {
          id: "m6",
          sender: "me",
          time: "12:28",
          text: "Gladly. If one careful reader missed it, others certainly will.",
          textTr:
            "Memnuniyetle. Dikkatli bir okur kaçırdıysa başkaları da mutlaka kaçırır.",
        },
      ],
    },
    practice: {
      wheel: {
        id: "wheel-1",
        instruction:
          "Spin the wheel and speak about the topic for two minutes.",
        instructionTr: "Çarkı çevir ve çıkan bölüm hakkında 2 dakika konuş.",
        items: [
          {
            id: "p1",
            prompt: "How do you react when experts criticise your work?",
            promptTr: "Uzmanlar çalışmanı eleştirdiğinde nasıl tepki verirsin?",
          },
          {
            id: "p2",
            prompt: "Why is it hard to admit that we were wrong?",
            promptTr: "Yanıldığımızı kabul etmek neden zordur?",
          },
          {
            id: "p3",
            prompt: "What is the difference between a cause and a coincidence?",
            promptTr: "Neden ile tesadüf arasındaki fark nedir?",
          },
          {
            id: "p4",
            prompt: "Describe useful criticism that you received.",
            promptTr: "Aldığın yararlı bir eleştiriyi anlat.",
          },
        ],
        hint: "Her bölüm için önce kısa not al, sonra yüksek sesle konuş.",
      },
      openBox: {
        id: "box-1",
        instruction: "Open a box and speak about the topic for two minutes.",
        instructionTr:
          "Bir kutuya dokun; çıkan bölüm hakkında mikrofonla 2 dakika konuş.",
        items: [
          {
            id: "b1",
            prompt: "Defend your findings against a sceptic.",
            promptTr: "Bulgularını bir şüpheciye karşı savun.",
          },
          {
            id: "b2",
            prompt: "Criticise an argument, not the person.",
            promptTr: "Kişiyi değil, savı eleştir.",
          },
          {
            id: "b3",
            prompt: "Concede a point gracefully.",
            promptTr: "Bir noktada zarifçe hak ver.",
          },
        ],
        hint: "Kutuları sırayla veya rastgele açabilirsin.",
      },
      randomCards: {
        id: "cards-1",
        instruction:
          "Shuffle the deck, deal a card and speak about the prompt.",
        instructionTr:
          "Desteye dokun; çıkan bölüm hakkında mikrofonla 2 dakika konuş.",
        items: [
          {
            id: "c1",
            prompt: "Should reviews be anonymous?",
            promptTr: "Değerlendirmeler anonim olmalı mı?",
          },
          {
            id: "c2",
            prompt: "Is it possible to be completely objective?",
            promptTr: "Tamamen nesnel olmak mümkün mü?",
          },
          {
            id: "c3",
            prompt: "Should failed experiments be published?",
            promptTr: "Başarısız deneyler yayımlanmalı mı?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "We speak of a tendency and not a rule",
          speakWhenDoneTr: "Kuraldan değil, eğilimden söz ediyoruz.",
          words: [
            { answer: "we", letters: ["e", "w"] },
            { answer: "speak", letters: ["e", "k", "a", "p", "s"] },
            { answer: "of", letters: ["f", "o"] },
            { answer: "a", letters: ["a"] },
            {
              answer: "tendency",
              letters: ["e", "e", "d", "n", "t", "y", "n", "c"],
            },
            { answer: "and", letters: ["d", "a", "n"] },
            { answer: "not", letters: ["t", "o", "n"] },
            { answer: "a", letters: ["a"] },
            { answer: "rule", letters: ["u", "l", "e", "r"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "You have overlooked an obvious explanation",
          speakWhenDoneTr: "Bariz bir açıklamayı gözden kaçırdınız.",
          words: [
            { answer: "you", letters: ["o", "u", "y"] },
            { answer: "have", letters: ["e", "v", "h", "a"] },
            {
              answer: "overlooked",
              letters: ["o", "v", "e", "o", "o", "k", "d", "e", "r", "l"],
            },
            { answer: "an", letters: ["n", "a"] },
            { answer: "obvious", letters: ["o", "o", "i", "v", "b", "s", "u"] },
            {
              answer: "explanation",
              letters: ["e", "n", "i", "a", "o", "p", "n", "a", "t", "x", "l"],
            },
          ],
        },
      ],
    },
  },
  {
    id: "c1-speaking-a-conversation-we-kept-postponing",
    level: "C1",
    title: "Yaşlanan Ebeveyn",
    titleEn: "A Conversation We Kept Postponing",
    summaryTr: "Yaşlı bir ebeveynin bakımı üzerine kardeşler arası konuşma.",
    glossary: {
      bin: "(bread bin) ekmek kutusu",
      fair: "haklı, adil",
      managing: "idare eden",
      pretending: "-mış gibi yapma",
      uncomfortable: "rahatsız edici",
      unopened: "açılmamış",
    },
    model: {
      contactName: "Brother Emir",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "15:12",
          text: "We can't go on pretending that Dad is managing perfectly well.",
          textTr: "Babamın gayet iyi idare ettiğini varsaymayı sürdüremeyiz.",
        },
        {
          id: "m2",
          sender: "me",
          time: "15:14",
          text: "I know. I found three unopened letters from the hospital in his bread bin.",
          textTr:
            "Biliyorum. Ekmek kutusunda hastaneden gelmiş, açılmamış üç mektup buldum.",
        },
        {
          id: "m3",
          sender: "them",
          time: "15:15",
          text: "I could take him in, but he'd never agree to leave the house.",
          textTr:
            "Onu yanıma alabilirim ama evinden ayrılmayı asla kabul etmez.",
        },
        {
          id: "m4",
          sender: "me",
          time: "15:16",
          text: "Because nobody has asked him. We keep talking about him, not to him.",
          textTr:
            "Çünkü ona soran olmadı. Onunla değil, hep onun hakkında konuşuyoruz.",
        },
        {
          id: "m5",
          sender: "them",
          time: "15:17",
          text: "That's uncomfortable to hear, but fair.",
          textTr: "Bunu duymak rahatsız edici ama haklısın.",
        },
        {
          id: "m6",
          sender: "me",
          time: "15:18",
          text: "Let's visit together on Sunday and begin by listening.",
          textTr: "Pazar günü birlikte gidelim ve işe dinleyerek başlayalım.",
        },
      ],
    },
    practice: {
      wheel: {
        id: "wheel-1",
        instruction:
          "Spin the wheel and speak about the topic for two minutes.",
        instructionTr: "Çarkı çevir ve çıkan bölüm hakkında 2 dakika konuş.",
        items: [
          {
            id: "p1",
            prompt: "How are elderly people cared for in your culture?",
            promptTr: "Kültüründe yaşlılara nasıl bakılıyor?",
          },
          {
            id: "p2",
            prompt: "Which conversations do families avoid?",
            promptTr: "Aileler hangi konuşmalardan kaçınır?",
          },
          {
            id: "p3",
            prompt: "What does independence mean in old age?",
            promptTr: "Yaşlılıkta bağımsızlık ne demektir?",
          },
          {
            id: "p4",
            prompt: "How would you like to live at eighty?",
            promptTr: "Seksen yaşında nasıl yaşamak istersin?",
          },
        ],
        hint: "Her bölüm için önce kısa not al, sonra yüksek sesle konuş.",
      },
      openBox: {
        id: "box-1",
        instruction: "Open a box and speak about the topic for two minutes.",
        instructionTr:
          "Bir kutuya dokun; çıkan bölüm hakkında mikrofonla 2 dakika konuş.",
        items: [
          {
            id: "b1",
            prompt: "Start a difficult conversation with a parent.",
            promptTr: "Bir ebeveyninle zor bir konuşma başlat.",
          },
          {
            id: "b2",
            prompt: "Share responsibilities fairly with a sibling.",
            promptTr: "Sorumlulukları kardeşinle adilce paylaş.",
          },
          {
            id: "b3",
            prompt: "Speak as an older person who wants to stay at home.",
            promptTr: "Evinde kalmak isteyen yaşlı biri gibi konuş.",
          },
        ],
        hint: "Kutuları sırayla veya rastgele açabilirsin.",
      },
      randomCards: {
        id: "cards-1",
        instruction:
          "Shuffle the deck, deal a card and speak about the prompt.",
        instructionTr:
          "Desteye dokun; çıkan bölüm hakkında mikrofonla 2 dakika konuş.",
        items: [
          {
            id: "c1",
            prompt: "Is caring for parents a duty or a choice?",
            promptTr: "Ebeveynlere bakmak görev mi, tercih mi?",
          },
          {
            id: "c2",
            prompt: "Would you trust a robot carer?",
            promptTr: "Robot bir bakıcıya güvenir miydin?",
          },
          {
            id: "c3",
            prompt: "Do we respect old age?",
            promptTr: "Yaşlılığa saygı duyuyor muyuz?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "We talk about him and not to him",
          speakWhenDoneTr: "Onunla değil, onun hakkında konuşuyoruz.",
          words: [
            { answer: "we", letters: ["e", "w"] },
            { answer: "talk", letters: ["k", "t", "a", "l"] },
            { answer: "about", letters: ["a", "b", "o", "t", "u"] },
            { answer: "him", letters: ["h", "m", "i"] },
            { answer: "and", letters: ["d", "a", "n"] },
            { answer: "not", letters: ["n", "t", "o"] },
            { answer: "to", letters: ["o", "t"] },
            { answer: "him", letters: ["m", "i", "h"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Let us begin by listening",
          speakWhenDoneTr: "İşe dinleyerek başlayalım.",
          words: [
            { answer: "let", letters: ["t", "e", "l"] },
            { answer: "us", letters: ["s", "u"] },
            { answer: "begin", letters: ["e", "i", "g", "n", "b"] },
            { answer: "by", letters: ["y", "b"] },
            {
              answer: "listening",
              letters: ["n", "i", "l", "n", "t", "g", "e", "i", "s"],
            },
          ],
        },
      ],
    },
  },
  {
    id: "c1-speaking-returning-a-statue",
    level: "C1",
    title: "Sanat Kime Ait?",
    titleEn: "Returning a Statue",
    summaryTr: "Müzedeki bir eserin iadesi üzerine tartışma.",
    glossary: {
      amusing: "eğlenceli",
      claim: "hak iddiası",
      disputes: "tartışır, itiraz eder",
      heritage: "miras",
      impeccably: "kusursuzca",
      loan: "ödünç verme",
      preserved: "korumuş",
      suggests: "ima eder",
    },
    model: {
      contactName: "Curator Philippe",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "12:55",
          text: "If we return this statue, every museum in Europe will be half empty.",
          textTr:
            "Bu heykeli iade edersek Avrupa'daki her müze yarı yarıya boşalır.",
        },
        {
          id: "m2",
          sender: "me",
          time: "12:57",
          text: "That argument rather suggests how those museums were filled.",
          textTr:
            "Bu sav, o müzelerin nasıl doldurulduğunu da ima ediyor aslında.",
        },
        {
          id: "m3",
          sender: "them",
          time: "12:59",
          text: "We have preserved it impeccably for a century and a half.",
          textTr: "Onu bir buçuk asırdır kusursuz biçimde koruduk.",
        },
        {
          id: "m4",
          sender: "me",
          time: "13:00",
          text: "No one disputes the care, only the claim. Looking after something isn't owning it.",
          textTr:
            "Kimse özeni sorgulamıyor, yalnızca hak iddiasını sorguluyor. Bir şeye bakmak ona sahip olmak değildir.",
        },
        {
          id: "m5",
          sender: "them",
          time: "13:01",
          text: "Would a long-term loan satisfy your government?",
          textTr: "Uzun süreli ödünç verme hükûmetinizi tatmin eder mi?",
        },
        {
          id: "m6",
          sender: "me",
          time: "13:02",
          text: "Lending people their own heritage? I doubt they would find that amusing.",
          textTr:
            "İnsanlara kendi miraslarını ödünç vermek mi? Bunu eğlenceli bulacaklarını sanmam.",
        },
      ],
    },
    practice: {
      wheel: {
        id: "wheel-1",
        instruction:
          "Spin the wheel and speak about the topic for two minutes.",
        instructionTr: "Çarkı çevir ve çıkan bölüm hakkında 2 dakika konuş.",
        items: [
          {
            id: "p1",
            prompt: "Who should own ancient art?",
            promptTr: "Antik eserler kime ait olmalı?",
          },
          {
            id: "p2",
            prompt: "Which object represents your culture best?",
            promptTr: "Kültürünü en iyi hangi nesne temsil eder?",
          },
          {
            id: "p3",
            prompt: "How should countries deal with painful history?",
            promptTr: "Ülkeler acı veren tarihle nasıl yüzleşmeli?",
          },
          {
            id: "p4",
            prompt: "Would you visit a museum of copies?",
            promptTr: "Kopyalardan oluşan bir müzeye gider miydin?",
          },
        ],
        hint: "Her bölüm için önce kısa not al, sonra yüksek sesle konuş.",
      },
      openBox: {
        id: "box-1",
        instruction: "Open a box and speak about the topic for two minutes.",
        instructionTr:
          "Bir kutuya dokun; çıkan bölüm hakkında mikrofonla 2 dakika konuş.",
        items: [
          {
            id: "b1",
            prompt: "Argue for keeping the statue.",
            promptTr: "Heykelin kalmasını savun.",
          },
          {
            id: "b2",
            prompt: "Propose a compromise between two nations.",
            promptTr: "İki ulus arasında bir uzlaşma öner.",
          },
          {
            id: "b3",
            prompt: "Guide visitors past an empty display case.",
            promptTr: "Ziyaretçilere boş bir vitrinin önünde rehberlik et.",
          },
        ],
        hint: "Kutuları sırayla veya rastgele açabilirsin.",
      },
      randomCards: {
        id: "cards-1",
        instruction:
          "Shuffle the deck, deal a card and speak about the prompt.",
        instructionTr:
          "Desteye dokun; çıkan bölüm hakkında mikrofonla 2 dakika konuş.",
        items: [
          {
            id: "c1",
            prompt: "Can the past be repaired?",
            promptTr: "Geçmiş onarılabilir mi?",
          },
          {
            id: "c2",
            prompt: "Does art belong to everyone?",
            promptTr: "Sanat herkese mi aittir?",
          },
          {
            id: "c3",
            prompt: "Should museums tell uncomfortable stories?",
            promptTr: "Müzeler rahatsız edici hikâyeler anlatmalı mı?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Looking after something is not owning it",
          speakWhenDoneTr: "Bir şeye bakmak ona sahip olmak değildir.",
          words: [
            { answer: "looking", letters: ["n", "k", "o", "i", "g", "l", "o"] },
            { answer: "after", letters: ["e", "r", "f", "t", "a"] },
            {
              answer: "something",
              letters: ["o", "h", "m", "n", "s", "g", "e", "t", "i"],
            },
            { answer: "is", letters: ["s", "i"] },
            { answer: "not", letters: ["t", "n", "o"] },
            { answer: "owning", letters: ["n", "o", "n", "i", "w", "g"] },
            { answer: "it", letters: ["t", "i"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "No one disputes the care you took",
          speakWhenDoneTr: "Kimse gösterdiğiniz özeni sorgulamıyor.",
          words: [
            { answer: "no", letters: ["o", "n"] },
            { answer: "one", letters: ["o", "e", "n"] },
            {
              answer: "disputes",
              letters: ["u", "d", "p", "t", "s", "e", "i", "s"],
            },
            { answer: "the", letters: ["e", "t", "h"] },
            { answer: "care", letters: ["e", "c", "r", "a"] },
            { answer: "you", letters: ["o", "y", "u"] },
            { answer: "took", letters: ["o", "o", "t", "k"] },
          ],
        },
      ],
    },
  },
  {
    id: "c1-speaking-rejected-by-an-algorithm",
    level: "C1",
    title: "Algoritmaya İtiraz",
    titleEn: "Rejected by an Algorithm",
    summaryTr: "Otomatik bir karara karşı açıklama talep etme.",
    glossary: {
      absurd: "saçma",
      declined: "reddetti",
      entitled: "hakkı olan",
      grounds: "gerekçe",
      override: "geçersiz kılmak",
      reasoning: "gerekçelendirme",
      visible: "görünür",
    },
    model: {
      contactName: "Bank Adviser Keith",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "10:09",
          text: "The system declined your application. I'm afraid I can't override it.",
          textTr:
            "Sistem başvurunuzu reddetti. Korkarım bunu geçersiz kılamam.",
        },
        {
          id: "m2",
          sender: "me",
          time: "10:10",
          text: "Can you at least tell me on what grounds?",
          textTr: "En azından hangi gerekçeyle olduğunu söyleyebilir misiniz?",
        },
        {
          id: "m3",
          sender: "them",
          time: "10:11",
          text: "It only displays a score. The reasoning isn't visible to us.",
          textTr: "Yalnızca bir puan gösteriyor. Gerekçeyi biz göremiyoruz.",
        },
        {
          id: "m4",
          sender: "me",
          time: "10:13",
          text: "So a decision about my life was made by something nobody here can explain?",
          textTr:
            "Yani hayatımla ilgili bir karar, buradaki kimsenin açıklayamadığı bir şey tarafından mı verildi?",
        },
        {
          id: "m5",
          sender: "them",
          time: "10:15",
          text: "When you put it like that, it does sound absurd.",
          textTr: "Böyle söyleyince gerçekten de saçma geliyor.",
        },
        {
          id: "m6",
          sender: "me",
          time: "10:16",
          text: "I'd like a human review in writing, which I believe I'm entitled to.",
          textTr:
            "Yazılı olarak insan tarafından inceleme istiyorum, sanırım buna hakkım var.",
        },
      ],
    },
    practice: {
      wheel: {
        id: "wheel-1",
        instruction:
          "Spin the wheel and speak about the topic for two minutes.",
        instructionTr: "Çarkı çevir ve çıkan bölüm hakkında 2 dakika konuş.",
        items: [
          {
            id: "p1",
            prompt: "Which decisions should never be left to machines?",
            promptTr: "Hangi kararlar asla makinelere bırakılmamalı?",
          },
          {
            id: "p2",
            prompt: "Have you ever been treated like a number?",
            promptTr: "Hiç sana bir numara gibi davranıldı mı?",
          },
          {
            id: "p3",
            prompt: "Can algorithms be biased?",
            promptTr: "Algoritmalar ön yargılı olabilir mi?",
          },
          {
            id: "p4",
            prompt: "Should you have a right to an explanation?",
            promptTr: "Açıklama isteme hakkın olmalı mı?",
          },
        ],
        hint: "Her bölüm için önce kısa not al, sonra yüksek sesle konuş.",
      },
      openBox: {
        id: "box-1",
        instruction: "Open a box and speak about the topic for two minutes.",
        instructionTr:
          "Bir kutuya dokun; çıkan bölüm hakkında mikrofonla 2 dakika konuş.",
        items: [
          {
            id: "b1",
            prompt: "Appeal against an unfair decision.",
            promptTr: "Haksız bir karara itiraz et.",
          },
          {
            id: "b2",
            prompt: "Explain a refusal with empathy.",
            promptTr: "Bir ret kararını empatiyle açıkla.",
          },
          {
            id: "b3",
            prompt: "Persuade an official to make an exception.",
            promptTr: "Bir yetkiliyi istisna yapmaya ikna et.",
          },
        ],
        hint: "Kutuları sırayla veya rastgele açabilirsin.",
      },
      randomCards: {
        id: "cards-1",
        instruction:
          "Shuffle the deck, deal a card and speak about the prompt.",
        instructionTr:
          "Desteye dokun; çıkan bölüm hakkında mikrofonla 2 dakika konuş.",
        items: [
          {
            id: "c1",
            prompt: "Are humans fairer than machines?",
            promptTr: "İnsanlar makinelerden daha mı adildir?",
          },
          {
            id: "c2",
            prompt: "Would you accept a robot judge?",
            promptTr: "Robot bir yargıcı kabul eder miydin?",
          },
          {
            id: "c3",
            prompt: "Is efficiency overrated?",
            promptTr: "Verimlilik gereğinden fazla mı önemseniyor?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "I would like a human review in writing",
          speakWhenDoneTr: "Yazılı olarak insan tarafından inceleme istiyorum.",
          words: [
            { answer: "i", letters: ["i"] },
            { answer: "would", letters: ["u", "d", "o", "w", "l"] },
            { answer: "like", letters: ["l", "i", "e", "k"] },
            { answer: "a", letters: ["a"] },
            { answer: "human", letters: ["h", "m", "u", "n", "a"] },
            { answer: "review", letters: ["i", "r", "e", "e", "w", "v"] },
            { answer: "in", letters: ["n", "i"] },
            { answer: "writing", letters: ["r", "w", "n", "g", "i", "t", "i"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Nobody here can explain the decision",
          speakWhenDoneTr: "Buradaki hiç kimse kararı açıklayamıyor.",
          words: [
            { answer: "nobody", letters: ["d", "y", "o", "b", "o", "n"] },
            { answer: "here", letters: ["r", "e", "e", "h"] },
            { answer: "can", letters: ["a", "n", "c"] },
            { answer: "explain", letters: ["l", "i", "a", "e", "n", "x", "p"] },
            { answer: "the", letters: ["h", "e", "t"] },
            {
              answer: "decision",
              letters: ["e", "d", "o", "i", "c", "i", "n", "s"],
            },
          ],
        },
      ],
    },
  },
  {
    id: "c1-speaking-in-defence-of-boredom",
    level: "C1",
    title: "Köşe Yazarıyla Atışma",
    titleEn: "In Defence of Boredom",
    summaryTr: "Can sıkıntısının değeri üzerine düşünsel bir sohbet.",
    glossary: {
      boredom: "can sıkıntısı",
      equally: "aynı derecede",
      gap: "boşluk",
      itch: "kaşıntı",
      occasionally: "ara sıra",
      puppet: "kukla",
      scratches: "kaşır",
    },
    model: {
      contactName: "Columnist Desmond",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "09:41",
          text: "You honestly believe that children should be bored more often?",
          textTr:
            "Çocukların daha sık sıkılması gerektiğine gerçekten inanıyor musun?",
        },
        {
          id: "m2",
          sender: "me",
          time: "09:42",
          text: "Absolutely. Boredom is the itch that imagination scratches.",
          textTr:
            "Kesinlikle. Can sıkıntısı, hayal gücünün kaşıdığı bir kaşıntıdır.",
        },
        {
          id: "m3",
          sender: "them",
          time: "09:44",
          text: "Try telling that to a parent on an eight-hour train journey.",
          textTr:
            "Bunu sekiz saatlik bir tren yolculuğundaki ebeveyne anlatmayı dene.",
        },
        {
          id: "m4",
          sender: "me",
          time: "09:45",
          text: "I have been that parent! Hour three was hell, but hour four produced a puppet show.",
          textTr:
            "O ebeveyn bendim! Üçüncü saat cehennemdi ama dördüncü saat bir kukla gösterisi doğurdu.",
        },
        {
          id: "m5",
          sender: "them",
          time: "09:47",
          text: "Couldn't a tablet have produced something equally creative?",
          textTr:
            "Bir tablet de aynı derecede yaratıcı bir şey ortaya çıkaramaz mıydı?",
        },
        {
          id: "m6",
          sender: "me",
          time: "09:49",
          text: "Occasionally, perhaps, but a tablet rarely leaves a gap that needs filling.",
          textTr:
            "Belki ara sıra ama bir tablet doldurulması gereken bir boşluğu nadiren bırakır.",
        },
      ],
    },
    practice: {
      wheel: {
        id: "wheel-1",
        instruction:
          "Spin the wheel and speak about the topic for two minutes.",
        instructionTr: "Çarkı çevir ve çıkan bölüm hakkında 2 dakika konuş.",
        items: [
          {
            id: "p1",
            prompt: "When were you last truly bored?",
            promptTr: "En son ne zaman gerçekten sıkıldın?",
          },
          {
            id: "p2",
            prompt: "What do you do when you have nothing to do?",
            promptTr: "Yapacak hiçbir şeyin olmadığında ne yaparsın?",
          },
          {
            id: "p3",
            prompt: "Are children over-scheduled today?",
            promptTr: "Bugün çocukların programı aşırı dolu mu?",
          },
          {
            id: "p4",
            prompt: "Where does your imagination work best?",
            promptTr: "Hayal gücün en iyi nerede çalışır?",
          },
        ],
        hint: "Her bölüm için önce kısa not al, sonra yüksek sesle konuş.",
      },
      openBox: {
        id: "box-1",
        instruction: "Open a box and speak about the topic for two minutes.",
        instructionTr:
          "Bir kutuya dokun; çıkan bölüm hakkında mikrofonla 2 dakika konuş.",
        items: [
          {
            id: "b1",
            prompt: "Entertain a bored child without a screen.",
            promptTr: "Sıkılan bir çocuğu ekransız eğlendir.",
          },
          {
            id: "b2",
            prompt: "Defend an unpopular opinion.",
            promptTr: "Sevilmeyen bir görüşü savun.",
          },
          {
            id: "b3",
            prompt: "Describe a long journey from your childhood.",
            promptTr: "Çocukluğundan uzun bir yolculuğu anlat.",
          },
        ],
        hint: "Kutuları sırayla veya rastgele açabilirsin.",
      },
      randomCards: {
        id: "cards-1",
        instruction:
          "Shuffle the deck, deal a card and speak about the prompt.",
        instructionTr:
          "Desteye dokun; çıkan bölüm hakkında mikrofonla 2 dakika konuş.",
        items: [
          {
            id: "c1",
            prompt: "Is doing nothing a skill?",
            promptTr: "Hiçbir şey yapmamak bir beceri midir?",
          },
          {
            id: "c2",
            prompt: "Do screens kill creativity?",
            promptTr: "Ekranlar yaratıcılığı öldürür mü?",
          },
          {
            id: "c3",
            prompt: "Is a busy life a full life?",
            promptTr: "Meşgul bir hayat dolu bir hayat mıdır?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Boredom feeds the imagination",
          speakWhenDoneTr: "Can sıkıntısı hayal gücünü besler.",
          words: [
            { answer: "boredom", letters: ["r", "o", "o", "e", "d", "m", "b"] },
            { answer: "feeds", letters: ["e", "s", "e", "d", "f"] },
            { answer: "the", letters: ["h", "t", "e"] },
            {
              answer: "imagination",
              letters: ["a", "n", "a", "i", "m", "o", "i", "t", "i", "n", "g"],
            },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "A tablet rarely leaves a gap",
          speakWhenDoneTr: "Bir tablet nadiren boşluk bırakır.",
          words: [
            { answer: "a", letters: ["a"] },
            { answer: "tablet", letters: ["t", "b", "a", "l", "t", "e"] },
            { answer: "rarely", letters: ["l", "r", "e", "y", "a", "r"] },
            { answer: "leaves", letters: ["e", "s", "v", "e", "a", "l"] },
            { answer: "a", letters: ["a"] },
            { answer: "gap", letters: ["a", "p", "g"] },
          ],
        },
      ],
    },
  },
  {
    id: "c1-speaking-protecting-a-source",
    level: "C1",
    title: "Gazetecinin Kaynağı",
    titleEn: "Protecting a Source",
    summaryTr: "Haber etiği ve gizli kaynak üzerine tartışma.",
    glossary: {
      assure: "güvence vermek",
      demanding: "talep eden",
      dock: "sanık sandalyesi",
      genuine: "gerçek, sahici",
      leaked: "sızdırdı",
      ministry: "bakanlık",
      verified: "doğruladı",
      word: "(give my word) söz vermek",
    },
    model: {
      contactName: "Editor in Chief Ronan",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "11:27",
          text: "The ministry is demanding the name of whoever leaked those documents.",
          textTr: "Bakanlık o belgeleri sızdıran kişinin adını istiyor.",
        },
        {
          id: "m2",
          sender: "me",
          time: "11:28",
          text: "They can demand all they like. I gave my word.",
          textTr: "İstedikleri kadar isteyebilirler. Ben söz verdim.",
        },
        {
          id: "m3",
          sender: "them",
          time: "11:30",
          text: "You realise this could end up in court, with you in the dock?",
          textTr:
            "Bunun mahkemede, sen sanık sandalyesindeyken bitebileceğinin farkında mısın?",
        },
        {
          id: "m4",
          sender: "me",
          time: "11:32",
          text: "I do. But if I give one name, nobody will ever talk to us again.",
          textTr:
            "Farkındayım. Ama bir isim verirsem kimse bir daha bizimle konuşmaz.",
        },
        {
          id: "m5",
          sender: "them",
          time: "11:34",
          text: "At the very least, can you assure me that the documents are genuine?",
          textTr:
            "En azından belgelerin gerçek olduğuna dair bana güvence verebilir misin?",
        },
        {
          id: "m6",
          sender: "me",
          time: "11:36",
          text: "Two independent experts verified them, and I kept a record of every step.",
          textTr: "İki bağımsız uzman doğruladı ve her adımın kaydını tuttum.",
        },
      ],
    },
    practice: {
      wheel: {
        id: "wheel-1",
        instruction:
          "Spin the wheel and speak about the topic for two minutes.",
        instructionTr: "Çarkı çevir ve çıkan bölüm hakkında 2 dakika konuş.",
        items: [
          {
            id: "p1",
            prompt: "Is it ever right to leak a secret?",
            promptTr: "Bir sırrı sızdırmak hiç doğru olabilir mi?",
          },
          {
            id: "p2",
            prompt: "What is the role of the press in society?",
            promptTr: "Basının toplumdaki rolü nedir?",
          },
          {
            id: "p3",
            prompt: "Would you risk prison for a principle?",
            promptTr: "Bir ilke uğruna hapsi göze alır mıydın?",
          },
          {
            id: "p4",
            prompt: "How do you decide whom to trust?",
            promptTr: "Kime güveneceğine nasıl karar verirsin?",
          },
        ],
        hint: "Her bölüm için önce kısa not al, sonra yüksek sesle konuş.",
      },
      openBox: {
        id: "box-1",
        instruction: "Open a box and speak about the topic for two minutes.",
        instructionTr:
          "Bir kutuya dokun; çıkan bölüm hakkında mikrofonla 2 dakika konuş.",
        items: [
          {
            id: "b1",
            prompt: "Persuade a nervous witness to speak.",
            promptTr: "Tedirgin bir tanığı konuşmaya ikna et.",
          },
          {
            id: "b2",
            prompt: "Refuse to reveal a secret under pressure.",
            promptTr: "Baskı altında bir sırrı açıklamayı reddet.",
          },
          {
            id: "b3",
            prompt: "Interview a politician who avoids questions.",
            promptTr: "Sorulardan kaçan bir siyasetçiyle röportaj yap.",
          },
        ],
        hint: "Kutuları sırayla veya rastgele açabilirsin.",
      },
      randomCards: {
        id: "cards-1",
        instruction:
          "Shuffle the deck, deal a card and speak about the prompt.",
        instructionTr:
          "Desteye dokun; çıkan bölüm hakkında mikrofonla 2 dakika konuş.",
        items: [
          {
            id: "c1",
            prompt: "Does the public have a right to know everything?",
            promptTr: "Halkın her şeyi bilmeye hakkı var mı?",
          },
          {
            id: "c2",
            prompt: "Is anonymity good for the internet?",
            promptTr: "Anonimlik internet için iyi mi?",
          },
          {
            id: "c3",
            prompt: "Can the press be truly free?",
            promptTr: "Basın gerçekten özgür olabilir mi?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "I gave my word to my source",
          speakWhenDoneTr: "Kaynağıma söz verdim.",
          words: [
            { answer: "i", letters: ["i"] },
            { answer: "gave", letters: ["v", "g", "a", "e"] },
            { answer: "my", letters: ["y", "m"] },
            { answer: "word", letters: ["d", "o", "r", "w"] },
            { answer: "to", letters: ["o", "t"] },
            { answer: "my", letters: ["y", "m"] },
            { answer: "source", letters: ["u", "c", "o", "r", "e", "s"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Two independent experts verified the documents",
          speakWhenDoneTr: "İki bağımsız uzman belgeleri doğruladı.",
          words: [
            { answer: "two", letters: ["o", "w", "t"] },
            {
              answer: "independent",
              letters: ["e", "n", "t", "d", "p", "n", "i", "d", "n", "e", "e"],
            },
            { answer: "experts", letters: ["p", "s", "e", "x", "t", "r", "e"] },
            {
              answer: "verified",
              letters: ["e", "v", "i", "e", "f", "r", "d", "i"],
            },
            { answer: "the", letters: ["h", "e", "t"] },
            {
              answer: "documents",
              letters: ["s", "u", "o", "m", "e", "c", "d", "n", "t"],
            },
          ],
        },
      ],
    },
  },
  {
    id: "c1-speaking-leading-from-within",
    level: "C1",
    title: "Şefsiz Orkestra",
    titleEn: "Leading from Within",
    summaryTr: "Liderlik ve güven üzerine müzikal bir sohbet.",
    glossary: {
      anticipates: "önceden sezer",
      bars: "(müzikte) ölçüler",
      baton: "şef bageti",
      conductor: "orkestra şefi",
      drift: "(drift apart) birbirinden kopmak",
      movement: "(müzikte) bölüm",
      rescue: "kurtarmak",
      terrifying: "ürkütücü",
    },
    model: {
      contactName: "Conductor Matthias",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "10:49",
          text: "I'm going to put down my baton for the slow movement. You'll lead each other.",
          textTr:
            "Ağır bölümde bagetimi bırakacağım. Birbirinizi siz yöneteceksiniz.",
        },
        {
          id: "m2",
          sender: "me",
          time: "10:50",
          text: "With no conductor? Won't we drift apart within a few bars?",
          textTr: "Şefsiz mi? Birkaç ölçü içinde birbirimizden kopmaz mıyız?",
        },
        {
          id: "m3",
          sender: "them",
          time: "10:51",
          text: "Only if you stop listening. Breathe with the cellos and follow the oboe.",
          textTr:
            "Yalnızca dinlemeyi bırakırsanız. Çellolarla nefes alın ve obuayı takip edin.",
        },
        {
          id: "m4",
          sender: "me",
          time: "10:53",
          text: "It's terrifying, but I suppose that's rather the point.",
          textTr: "Ürkütücü ama sanırım amaç da biraz bu.",
        },
        {
          id: "m5",
          sender: "them",
          time: "10:55",
          text: "Precisely. A frightened orchestra waits. A trusting one anticipates.",
          textTr:
            "Aynen öyle. Korkan bir orkestra bekler. Güvenen bir orkestra öngörür.",
        },
        {
          id: "m6",
          sender: "me",
          time: "10:56",
          text: "Then let's take it from bar forty, and please don't rescue us too soon.",
          textTr:
            "O zaman kırkıncı ölçüden alalım ve lütfen bizi çok erken kurtarmayın.",
        },
      ],
    },
    practice: {
      wheel: {
        id: "wheel-1",
        instruction:
          "Spin the wheel and speak about the topic for two minutes.",
        instructionTr: "Çarkı çevir ve çıkan bölüm hakkında 2 dakika konuş.",
        items: [
          {
            id: "p1",
            prompt: "What makes a good leader?",
            promptTr: "İyi bir lideri iyi yapan nedir?",
          },
          {
            id: "p2",
            prompt: "Do you prefer leading or following?",
            promptTr: "Yönetmeyi mi, takip etmeyi mi tercih edersin?",
          },
          {
            id: "p3",
            prompt: "How does a team learn to trust itself?",
            promptTr: "Bir ekip kendine güvenmeyi nasıl öğrenir?",
          },
          {
            id: "p4",
            prompt: "What role does music play in your life?",
            promptTr: "Müziğin hayatındaki rolü nedir?",
          },
        ],
        hint: "Her bölüm için önce kısa not al, sonra yüksek sesle konuş.",
      },
      openBox: {
        id: "box-1",
        instruction: "Open a box and speak about the topic for two minutes.",
        instructionTr:
          "Bir kutuya dokun; çıkan bölüm hakkında mikrofonla 2 dakika konuş.",
        items: [
          {
            id: "b1",
            prompt: "Hand over a task without interfering.",
            promptTr: "Karışmadan bir görevi devret.",
          },
          {
            id: "b2",
            prompt: "Encourage a team that is afraid of failing.",
            promptTr: "Başarısızlıktan korkan bir ekibi yüreklendir.",
          },
          {
            id: "b3",
            prompt: "Describe a piece of music in words.",
            promptTr: "Bir müzik parçasını sözcüklerle anlat.",
          },
        ],
        hint: "Kutuları sırayla veya rastgele açabilirsin.",
      },
      randomCards: {
        id: "cards-1",
        instruction:
          "Shuffle the deck, deal a card and speak about the prompt.",
        instructionTr:
          "Desteye dokun; çıkan bölüm hakkında mikrofonla 2 dakika konuş.",
        items: [
          {
            id: "c1",
            prompt: "Can a group work without a leader?",
            promptTr: "Bir grup lidersiz çalışabilir mi?",
          },
          {
            id: "c2",
            prompt: "Is control the opposite of trust?",
            promptTr: "Kontrol, güvenin karşıtı mıdır?",
          },
          {
            id: "c3",
            prompt: "Should every child learn an instrument?",
            promptTr: "Her çocuk bir enstrüman öğrenmeli mi?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Breathe with the others and listen",
          speakWhenDoneTr: "Diğerleriyle birlikte nefes al ve dinle.",
          words: [
            { answer: "breathe", letters: ["b", "r", "e", "t", "h", "a", "e"] },
            { answer: "with", letters: ["t", "h", "i", "w"] },
            { answer: "the", letters: ["h", "t", "e"] },
            { answer: "others", letters: ["o", "h", "s", "t", "r", "e"] },
            { answer: "and", letters: ["d", "n", "a"] },
            { answer: "listen", letters: ["l", "i", "s", "e", "n", "t"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Please do not rescue us too soon",
          speakWhenDoneTr: "Lütfen bizi çok erken kurtarma.",
          words: [
            { answer: "please", letters: ["s", "p", "e", "e", "a", "l"] },
            { answer: "do", letters: ["o", "d"] },
            { answer: "not", letters: ["t", "n", "o"] },
            { answer: "rescue", letters: ["u", "s", "e", "c", "r", "e"] },
            { answer: "us", letters: ["s", "u"] },
            { answer: "too", letters: ["o", "o", "t"] },
            { answer: "soon", letters: ["s", "o", "n", "o"] },
          ],
        },
      ],
    },
  },
  {
    id: "c1-speaking-too-many-visitors",
    level: "C1",
    title: "Turizm Çelişkisi",
    titleEn: "Too Many Visitors",
    summaryTr: "Aşırı turizmin yarattığı çelişkiler üzerine söyleşi.",
    glossary: {
      afford: "gücü yetmek",
      biting: "ısıran",
      capping: "üst sınır koyma",
      critics: "eleştirenler",
      crowds: "kalabalıklar",
      fund: "finanse etmek",
      housing: "konut",
      strangling: "boğan",
    },
    model: {
      contactName: "Island Mayor Stavros",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "me",
          time: "17:37",
          text: "Mayor, critics say you're biting the hand that feeds the island.",
          textTr:
            "Sayın Başkan, eleştirenler adayı besleyen eli ısırdığınızı söylüyor.",
        },
        {
          id: "m2",
          sender: "them",
          time: "17:38",
          text: "That hand is also strangling us. Our nurses can't afford to live here.",
          textTr:
            "O el aynı zamanda bizi boğuyor. Hemşirelerimizin burada yaşamaya gücü yetmiyor.",
        },
        {
          id: "m3",
          sender: "me",
          time: "17:39",
          text: "Would capping visitor numbers not simply push prices higher?",
          textTr:
            "Ziyaretçi sayısını sınırlamak fiyatları daha da yükseltmez mi?",
        },
        {
          id: "m4",
          sender: "them",
          time: "17:40",
          text: "It might, which is why half of the new tax will fund housing.",
          textTr:
            "Yükseltebilir, bu yüzden yeni verginin yarısı konutlara ayrılacak.",
        },
        {
          id: "m5",
          sender: "me",
          time: "17:42",
          text: "And what do you say to families whose cafes depend on the crowds?",
          textTr: "Peki kafeleri kalabalığa bağlı olan ailelere ne diyorsunuz?",
        },
        {
          id: "m6",
          sender: "them",
          time: "17:44",
          text: "That fewer guests who stay longer are worth more than thousands who only take photographs.",
          textTr:
            "Daha uzun kalan az sayıda misafirin, yalnızca fotoğraf çeken binlercesinden daha değerli olduğunu.",
        },
      ],
    },
    practice: {
      wheel: {
        id: "wheel-1",
        instruction:
          "Spin the wheel and speak about the topic for two minutes.",
        instructionTr: "Çarkı çevir ve çıkan bölüm hakkında 2 dakika konuş.",
        items: [
          {
            id: "p1",
            prompt: "How has tourism changed a place you know?",
            promptTr: "Turizm bildiğin bir yeri nasıl değiştirdi?",
          },
          {
            id: "p2",
            prompt: "What does responsible travel look like?",
            promptTr: "Sorumlu seyahat nasıl olur?",
          },
          {
            id: "p3",
            prompt: "Should famous places charge an entrance fee?",
            promptTr: "Ünlü yerler giriş ücreti almalı mı?",
          },
          {
            id: "p4",
            prompt: "Would you live in a tourist town?",
            promptTr: "Turistik bir kasabada yaşar mıydın?",
          },
        ],
        hint: "Her bölüm için önce kısa not al, sonra yüksek sesle konuş.",
      },
      openBox: {
        id: "box-1",
        instruction: "Open a box and speak about the topic for two minutes.",
        instructionTr:
          "Bir kutuya dokun; çıkan bölüm hakkında mikrofonla 2 dakika konuş.",
        items: [
          {
            id: "b1",
            prompt: "Challenge a mayor about a new tax.",
            promptTr: "Yeni bir vergi konusunda belediye başkanını sorgula.",
          },
          {
            id: "b2",
            prompt: "Speak as a cafe owner who may lose customers.",
            promptTr: "Müşteri kaybedebilecek bir kafe sahibi olarak konuş.",
          },
          {
            id: "b3",
            prompt: "Promote a place that nobody visits.",
            promptTr: "Kimsenin gitmediği bir yeri tanıt.",
          },
        ],
        hint: "Kutuları sırayla veya rastgele açabilirsin.",
      },
      randomCards: {
        id: "cards-1",
        instruction:
          "Shuffle the deck, deal a card and speak about the prompt.",
        instructionTr:
          "Desteye dokun; çıkan bölüm hakkında mikrofonla 2 dakika konuş.",
        items: [
          {
            id: "c1",
            prompt: "Do photographs ruin travel?",
            promptTr: "Fotoğraflar seyahati bozar mı?",
          },
          {
            id: "c2",
            prompt: "Is flying for pleasure selfish?",
            promptTr: "Keyif için uçmak bencillik mi?",
          },
          {
            id: "c3",
            prompt: "Can a place be loved to death?",
            promptTr: "Bir yer sevilmekten yok olabilir mi?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Our nurses can not afford to live here",
          speakWhenDoneTr: "Hemşirelerimizin burada yaşamaya gücü yetmiyor.",
          words: [
            { answer: "our", letters: ["u", "o", "r"] },
            { answer: "nurses", letters: ["r", "s", "e", "s", "u", "n"] },
            { answer: "can", letters: ["c", "n", "a"] },
            { answer: "not", letters: ["n", "t", "o"] },
            { answer: "afford", letters: ["d", "f", "a", "r", "f", "o"] },
            { answer: "to", letters: ["o", "t"] },
            { answer: "live", letters: ["l", "i", "e", "v"] },
            { answer: "here", letters: ["r", "e", "e", "h"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Half of the tax will fund housing",
          speakWhenDoneTr: "Verginin yarısı konutlara ayrılacak.",
          words: [
            { answer: "half", letters: ["h", "l", "f", "a"] },
            { answer: "of", letters: ["f", "o"] },
            { answer: "the", letters: ["h", "e", "t"] },
            { answer: "tax", letters: ["t", "x", "a"] },
            { answer: "will", letters: ["l", "l", "i", "w"] },
            { answer: "fund", letters: ["u", "f", "d", "n"] },
            { answer: "housing", letters: ["g", "o", "u", "i", "n", "h", "s"] },
          ],
        },
      ],
    },
  },
  {
    id: "c1-speaking-a-late-diagnosis",
    level: "C1",
    title: "Geç Gelen Teşhis",
    titleEn: "A Late Diagnosis",
    summaryTr: "Yetişkinlikte alınan bir teşhisi paylaşma ve anlama.",
    glossary: {
      ashamed: "utanmış",
      diagnosed: "teşhis konmuş",
      dyslexia: "disleksi",
      grieved: "yas tuttum",
      oddly: "tuhaf biçimde",
      relief: "rahatlama",
      teased: "takıldım",
    },
    model: {
      contactName: "Friend Callum",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "17:54",
          text: "You seem lighter somehow. Has something happened?",
          textTr: "Bir şekilde hafiflemiş görünüyorsun. Bir şey mi oldu?",
        },
        {
          id: "m2",
          sender: "me",
          time: "17:55",
          text: "I was diagnosed with dyslexia last week, at the grand old age of thirty-eight.",
          textTr:
            "Geçen hafta, tam otuz sekiz yaşında, bana disleksi teşhisi kondu.",
        },
        {
          id: "m3",
          sender: "them",
          time: "17:57",
          text: "Goodness. Is that a relief or a shock?",
          textTr: "Vay canına. Bu bir rahatlama mı, bir şok mu?",
        },
        {
          id: "m4",
          sender: "me",
          time: "17:59",
          text: "Both. I grieved for the girl who was called lazy, and then I felt oddly free.",
          textTr:
            "İkisi de. Tembel denen o kıza üzüldüm, sonra tuhaf bir özgürlük hissettim.",
        },
        {
          id: "m5",
          sender: "them",
          time: "18:00",
          text: "I'm ashamed to say I teased you about your spelling.",
          textTr: "Yazımınla dalga geçtiğimi söylemeye utanıyorum.",
        },
        {
          id: "m6",
          sender: "me",
          time: "18:01",
          text: "You weren't to know, and neither was I. Just read my emails kindly from now on.",
          textTr:
            "Bilemezdin, ben de bilmiyordum. Bundan sonra e-postalarımı anlayışla oku yeter.",
        },
      ],
    },
    practice: {
      wheel: {
        id: "wheel-1",
        instruction:
          "Spin the wheel and speak about the topic for two minutes.",
        instructionTr: "Çarkı çevir ve çıkan bölüm hakkında 2 dakika konuş.",
        items: [
          {
            id: "p1",
            prompt: "How can a label help or harm a person?",
            promptTr: "Bir etiket insana nasıl yardım eder veya zarar verir?",
          },
          {
            id: "p2",
            prompt: "What did your teachers get wrong about you?",
            promptTr: "Öğretmenlerin senin hakkında neyi yanlış anladı?",
          },
          {
            id: "p3",
            prompt: "How could schools support different learners?",
            promptTr: "Okullar farklı öğrenenleri nasıl destekleyebilir?",
          },
          {
            id: "p4",
            prompt: "What have you learned about yourself as an adult?",
            promptTr: "Yetişkinken kendin hakkında ne öğrendin?",
          },
        ],
        hint: "Her bölüm için önce kısa not al, sonra yüksek sesle konuş.",
      },
      openBox: {
        id: "box-1",
        instruction: "Open a box and speak about the topic for two minutes.",
        instructionTr:
          "Bir kutuya dokun; çıkan bölüm hakkında mikrofonla 2 dakika konuş.",
        items: [
          {
            id: "b1",
            prompt: "Share a personal discovery with a friend.",
            promptTr: "Kişisel bir keşfini bir arkadaşınla paylaş.",
          },
          {
            id: "b2",
            prompt: "Apologise for an old, careless joke.",
            promptTr: "Eski, düşüncesiz bir şaka için özür dile.",
          },
          {
            id: "b3",
            prompt: "Reassure a child who thinks they are stupid.",
            promptTr: "Kendini aptal sanan bir çocuğu rahatlat.",
          },
        ],
        hint: "Kutuları sırayla veya rastgele açabilirsin.",
      },
      randomCards: {
        id: "cards-1",
        instruction:
          "Shuffle the deck, deal a card and speak about the prompt.",
        instructionTr:
          "Desteye dokun; çıkan bölüm hakkında mikrofonla 2 dakika konuş.",
        items: [
          {
            id: "c1",
            prompt: "Is everyone lazy sometimes?",
            promptTr: "Herkes bazen tembel midir?",
          },
          {
            id: "c2",
            prompt: "Is intelligence measured fairly?",
            promptTr: "Zekâ adil biçimde ölçülüyor mu?",
          },
          {
            id: "c3",
            prompt: "Is it ever too late to understand yourself?",
            promptTr: "Kendini anlamak için hiç geç olur mu?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "You were not to know",
          speakWhenDoneTr: "Bilemezdin.",
          words: [
            { answer: "you", letters: ["o", "u", "y"] },
            { answer: "were", letters: ["r", "w", "e", "e"] },
            { answer: "not", letters: ["o", "t", "n"] },
            { answer: "to", letters: ["o", "t"] },
            { answer: "know", letters: ["w", "n", "k", "o"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Read my emails kindly from now on",
          speakWhenDoneTr: "Bundan sonra e-postalarımı anlayışla oku.",
          words: [
            { answer: "read", letters: ["d", "e", "a", "r"] },
            { answer: "my", letters: ["y", "m"] },
            { answer: "emails", letters: ["i", "l", "m", "e", "a", "s"] },
            { answer: "kindly", letters: ["l", "k", "i", "n", "y", "d"] },
            { answer: "from", letters: ["m", "f", "r", "o"] },
            { answer: "now", letters: ["n", "w", "o"] },
            { answer: "on", letters: ["n", "o"] },
          ],
        },
      ],
    },
  },
  {
    id: "c1-speaking-is-english-going-downhill",
    level: "C1",
    title: "Dil Polisi",
    titleEn: "Is English Going Downhill?",
    summaryTr: "Dilin değişimi üzerine esprili bir tartışma.",
    glossary: {
      abandon: "terk etmek",
      explode: "patlamak",
      fence: "çit",
      figuratively: "mecazen",
      literally: "kelimenin tam anlamıyla",
      longevity: "uzun ömürlülük",
      respectable: "saygın",
    },
    model: {
      contactName: "Grammarian Percy",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "15:59",
          text: "If I hear literally used for figuratively once more, I shall literally explode.",
          textTr:
            "Mecazen yerine bir kez daha kelimenin tam anlamıyla dendiğini duyarsam kelimenin tam anlamıyla patlayacağım.",
        },
        {
          id: "m2",
          sender: "me",
          time: "16:00",
          text: "Percy, writers have been doing that since the eighteenth century.",
          textTr: "Percy, yazarlar bunu on sekizinci yüzyıldan beri yapıyor.",
        },
        {
          id: "m3",
          sender: "them",
          time: "16:02",
          text: "Longevity doesn't make an error respectable.",
          textTr: "Uzun ömürlü olması bir hatayı saygın kılmaz.",
        },
        {
          id: "m4",
          sender: "me",
          time: "16:04",
          text: "It rather does, actually. Half of our correct words began as somebody's mistake.",
          textTr:
            "Aslında epey kılıyor. Doğru sözcüklerimizin yarısı birinin hatası olarak başladı.",
        },
        {
          id: "m5",
          sender: "them",
          time: "16:05",
          text: "So anything goes, and we may as well abandon the dictionary?",
          textTr: "Yani her şey serbest, sözlüğü de bir kenara atalım öyle mi?",
        },
        {
          id: "m6",
          sender: "me",
          time: "16:06",
          text: "Not at all. A dictionary is a map, though, not a fence.",
          textTr: "Hiç de değil. Ama sözlük bir haritadır, çit değil.",
        },
      ],
    },
    practice: {
      wheel: {
        id: "wheel-1",
        instruction:
          "Spin the wheel and speak about the topic for two minutes.",
        instructionTr: "Çarkı çevir ve çıkan bölüm hakkında 2 dakika konuş.",
        items: [
          {
            id: "p1",
            prompt: "Which language mistakes annoy you?",
            promptTr: "Hangi dil hataları seni rahatsız eder?",
          },
          {
            id: "p2",
            prompt: "How is your language changing?",
            promptTr: "Dilin nasıl değişiyor?",
          },
          {
            id: "p3",
            prompt: "Who decides what is correct?",
            promptTr: "Neyin doğru olduğuna kim karar verir?",
          },
          {
            id: "p4",
            prompt: "Do you speak differently to different people?",
            promptTr: "Farklı insanlarla farklı mı konuşursun?",
          },
        ],
        hint: "Her bölüm için önce kısa not al, sonra yüksek sesle konuş.",
      },
      openBox: {
        id: "box-1",
        instruction: "Open a box and speak about the topic for two minutes.",
        instructionTr:
          "Bir kutuya dokun; çıkan bölüm hakkında mikrofonla 2 dakika konuş.",
        items: [
          {
            id: "b1",
            prompt: "Defend a word that people dislike.",
            promptTr: "İnsanların sevmediği bir sözcüğü savun.",
          },
          {
            id: "b2",
            prompt: "Correct someone without embarrassing them.",
            promptTr: "Birini utandırmadan düzelt.",
          },
          {
            id: "b3",
            prompt: "Argue that rules matter.",
            promptTr: "Kuralların önemli olduğunu savun.",
          },
        ],
        hint: "Kutuları sırayla veya rastgele açabilirsin.",
      },
      randomCards: {
        id: "cards-1",
        instruction:
          "Shuffle the deck, deal a card and speak about the prompt.",
        instructionTr:
          "Desteye dokun; çıkan bölüm hakkında mikrofonla 2 dakika konuş.",
        items: [
          {
            id: "c1",
            prompt: "Do emojis enrich language?",
            promptTr: "Emojiler dili zenginleştirir mi?",
          },
          {
            id: "c2",
            prompt: "Should foreign words be kept out?",
            promptTr: "Yabancı sözcükler dışarıda tutulmalı mı?",
          },
          {
            id: "c3",
            prompt: "Is bad grammar bad manners?",
            promptTr: "Kötü dil bilgisi görgüsüzlük müdür?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "A dictionary is a map and not a fence",
          speakWhenDoneTr: "Sözlük bir haritadır, çit değil.",
          words: [
            { answer: "a", letters: ["a"] },
            {
              answer: "dictionary",
              letters: ["i", "y", "d", "n", "r", "c", "a", "o", "t", "i"],
            },
            { answer: "is", letters: ["s", "i"] },
            { answer: "a", letters: ["a"] },
            { answer: "map", letters: ["m", "p", "a"] },
            { answer: "and", letters: ["d", "a", "n"] },
            { answer: "not", letters: ["t", "o", "n"] },
            { answer: "a", letters: ["a"] },
            { answer: "fence", letters: ["n", "f", "e", "c", "e"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Many correct words began as mistakes",
          speakWhenDoneTr: "Pek çok doğru sözcük hata olarak başladı.",
          words: [
            { answer: "many", letters: ["y", "a", "n", "m"] },
            { answer: "correct", letters: ["r", "r", "c", "e", "t", "o", "c"] },
            { answer: "words", letters: ["o", "r", "d", "w", "s"] },
            { answer: "began", letters: ["a", "b", "n", "g", "e"] },
            { answer: "as", letters: ["s", "a"] },
            {
              answer: "mistakes",
              letters: ["m", "t", "s", "e", "a", "s", "i", "k"],
            },
          ],
        },
      ],
    },
  },
  {
    id: "c1-speaking-rockets-or-hospitals",
    level: "C1",
    title: "Uzay Bütçesi",
    titleEn: "Rockets or Hospitals?",
    summaryTr: "Kamu harcamalarında öncelikler üzerine münazara.",
    glossary: {
      aside: "bir yana",
      curiosity: "merak",
      devised: "geliştirdi",
      distrust: "güvenmemek",
      justify: "haklı çıkarmak",
      receipts: "makbuzlar",
      rely: "(rely on) dayanmak",
      short: "(short of) yetersiz",
    },
    model: {
      contactName: "Senator Blake",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "09:02",
          text: "How can you justify a telescope while hospitals are short of beds?",
          textTr:
            "Hastanelerde yatak yetersizken bir teleskobu nasıl haklı çıkarabilirsiniz?",
        },
        {
          id: "m2",
          sender: "me",
          time: "09:04",
          text: "Because it's a false choice. The telescope costs less than a week of road repairs.",
          textTr:
            "Çünkü bu sahte bir ikilem. Teleskop, bir haftalık yol tamirinden daha ucuz.",
        },
        {
          id: "m3",
          sender: "them",
          time: "09:06",
          text: "Try explaining that to somebody on a waiting list.",
          textTr: "Bunu bekleme listesindeki birine açıklamayı deneyin.",
        },
        {
          id: "m4",
          sender: "me",
          time: "09:08",
          text: "I would, by pointing out that hospital scanners rely on techniques astronomers devised.",
          textTr:
            "Açıklardım, hastane tarayıcılarının gök bilimcilerin geliştirdiği tekniklere dayandığını belirterek.",
        },
        {
          id: "m5",
          sender: "them",
          time: "09:09",
          text: "Convenient examples aside, can you promise results?",
          textTr: "İşinize gelen örnekler bir yana, sonuç vadedebilir misiniz?",
        },
        {
          id: "m6",
          sender: "me",
          time: "09:10",
          text: "No, and I'd distrust any scientist who did. Curiosity doesn't issue receipts.",
          textTr:
            "Hayır, vadeden bilim insanına da güvenmezdim. Merak makbuz kesmez.",
        },
      ],
    },
    practice: {
      wheel: {
        id: "wheel-1",
        instruction:
          "Spin the wheel and speak about the topic for two minutes.",
        instructionTr: "Çarkı çevir ve çıkan bölüm hakkında 2 dakika konuş.",
        items: [
          {
            id: "p1",
            prompt: "How should governments set priorities?",
            promptTr: "Hükûmetler öncelikleri nasıl belirlemeli?",
          },
          {
            id: "p2",
            prompt: "Is space exploration worth its cost?",
            promptTr: "Uzay araştırmaları maliyetine değer mi?",
          },
          {
            id: "p3",
            prompt: "What would you fund with a billion pounds?",
            promptTr: "Bir milyar poundla neyi finanse ederdin?",
          },
          {
            id: "p4",
            prompt: "Which invention had unexpected benefits?",
            promptTr: "Hangi icadın beklenmedik faydaları oldu?",
          },
        ],
        hint: "Her bölüm için önce kısa not al, sonra yüksek sesle konuş.",
      },
      openBox: {
        id: "box-1",
        instruction: "Open a box and speak about the topic for two minutes.",
        instructionTr:
          "Bir kutuya dokun; çıkan bölüm hakkında mikrofonla 2 dakika konuş.",
        items: [
          {
            id: "b1",
            prompt: "Argue against spending money on space.",
            promptTr: "Uzaya para harcanmasına karşı çık.",
          },
          {
            id: "b2",
            prompt: "Expose a false choice in an argument.",
            promptTr: "Bir savdaki sahte ikilemi ortaya çıkar.",
          },
          {
            id: "b3",
            prompt: "Win over an audience that disagrees with you.",
            promptTr: "Seninle aynı fikirde olmayan bir kitleyi kazan.",
          },
        ],
        hint: "Kutuları sırayla veya rastgele açabilirsin.",
      },
      randomCards: {
        id: "cards-1",
        instruction:
          "Shuffle the deck, deal a card and speak about the prompt.",
        instructionTr:
          "Desteye dokun; çıkan bölüm hakkında mikrofonla 2 dakika konuş.",
        items: [
          {
            id: "c1",
            prompt: "Should research always be useful?",
            promptTr: "Araştırma her zaman yararlı olmalı mı?",
          },
          {
            id: "c2",
            prompt: "Do taxpayers have a say in science?",
            promptTr: "Vergi ödeyenlerin bilimde söz hakkı var mı?",
          },
          {
            id: "c3",
            prompt: "Is there life out there?",
            promptTr: "Dışarıda yaşam var mı?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "It is a false choice",
          speakWhenDoneTr: "Bu sahte bir ikilem.",
          words: [
            { answer: "it", letters: ["t", "i"] },
            { answer: "is", letters: ["s", "i"] },
            { answer: "a", letters: ["a"] },
            { answer: "false", letters: ["f", "a", "s", "l", "e"] },
            { answer: "choice", letters: ["o", "e", "i", "c", "c", "h"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Curiosity does not issue receipts",
          speakWhenDoneTr: "Merak makbuz kesmez.",
          words: [
            {
              answer: "curiosity",
              letters: ["c", "o", "r", "t", "i", "i", "y", "u", "s"],
            },
            { answer: "does", letters: ["s", "e", "o", "d"] },
            { answer: "not", letters: ["n", "t", "o"] },
            { answer: "issue", letters: ["s", "i", "s", "e", "u"] },
            {
              answer: "receipts",
              letters: ["e", "s", "p", "r", "t", "c", "i", "e"],
            },
          ],
        },
      ],
    },
  },
  {
    id: "c1-speaking-strangers-on-a-night-train",
    level: "C1",
    title: "Gece Trenindeki Yabancı",
    titleEn: "Strangers on a Night Train",
    summaryTr: "Bir yabancıyla beklenmedik derinlikte bir sohbet.",
    glossary: {
      border: "sınır",
      dawn: "şafak",
      envelope: "zarf",
      infinitely: "sonsuz derecede",
      staring: "dik dik bakan",
      unread: "okunmamış",
    },
    model: {
      contactName: "Fellow Passenger Elias",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "12:16",
          text: "You've been staring at that envelope since the border. Bad news?",
          textTr: "Sınırdan beri o zarfa bakıyorsun. Kötü haber mi?",
        },
        {
          id: "m2",
          sender: "me",
          time: "12:18",
          text: "I don't know yet. It's from a father I haven't spoken to in eleven years.",
          textTr: "Henüz bilmiyorum. On bir yıldır konuşmadığım bir babadan.",
        },
        {
          id: "m3",
          sender: "them",
          time: "12:19",
          text: "Forgive me, but is it easier to tell a stranger than a friend?",
          textTr:
            "Kusura bakma ama bunu bir yabancıya söylemek arkadaşa söylemekten daha mı kolay?",
        },
        {
          id: "m4",
          sender: "me",
          time: "12:21",
          text: "Infinitely. You'll get off at dawn and take my secret with you.",
          textTr: "Hem de çok. Şafakta inip sırrımı da yanında götüreceksin.",
        },
        {
          id: "m5",
          sender: "them",
          time: "12:23",
          text: "Then let me say what a friend might not. An unread letter gets heavier.",
          textTr:
            "O zaman bir arkadaşın söylemeyeceğini söyleyeyim. Okunmamış mektup ağırlaşır.",
        },
        {
          id: "m6",
          sender: "me",
          time: "12:25",
          text: "Would you mind just sitting there while I open it?",
          textTr: "Ben onu açarken sadece orada oturur musun?",
        },
      ],
    },
    practice: {
      wheel: {
        id: "wheel-1",
        instruction:
          "Spin the wheel and speak about the topic for two minutes.",
        instructionTr: "Çarkı çevir ve çıkan bölüm hakkında 2 dakika konuş.",
        items: [
          {
            id: "p1",
            prompt: "Have you ever confided in a stranger?",
            promptTr: "Hiç bir yabancıya içini döktün mü?",
          },
          {
            id: "p2",
            prompt: "Why do journeys invite honesty?",
            promptTr: "Yolculuklar neden dürüstlüğe davet eder?",
          },
          {
            id: "p3",
            prompt: "What makes people lose touch with their family?",
            promptTr: "İnsanlar ailelerinden neden kopar?",
          },
          {
            id: "p4",
            prompt: "Describe a short meeting you still remember.",
            promptTr: "Hâlâ hatırladığın kısa bir karşılaşmayı anlat.",
          },
        ],
        hint: "Her bölüm için önce kısa not al, sonra yüksek sesle konuş.",
      },
      openBox: {
        id: "box-1",
        instruction: "Open a box and speak about the topic for two minutes.",
        instructionTr:
          "Bir kutuya dokun; çıkan bölüm hakkında mikrofonla 2 dakika konuş.",
        items: [
          {
            id: "b1",
            prompt: "Comfort a stranger without asking too much.",
            promptTr: "Fazla soru sormadan bir yabancıyı teselli et.",
          },
          {
            id: "b2",
            prompt: "Speak to someone after years of silence.",
            promptTr: "Yıllar süren sessizlikten sonra biriyle konuş.",
          },
          {
            id: "b3",
            prompt: "Tell the story of an unopened letter.",
            promptTr: "Açılmamış bir mektubun hikâyesini anlat.",
          },
        ],
        hint: "Kutuları sırayla veya rastgele açabilirsin.",
      },
      randomCards: {
        id: "cards-1",
        instruction:
          "Shuffle the deck, deal a card and speak about the prompt.",
        instructionTr:
          "Desteye dokun; çıkan bölüm hakkında mikrofonla 2 dakika konuş.",
        items: [
          {
            id: "c1",
            prompt: "Is it ever too late to forgive?",
            promptTr: "Affetmek için hiç geç olur mu?",
          },
          {
            id: "c2",
            prompt: "Are secrets heavy?",
            promptTr: "Sırlar ağır mıdır?",
          },
          {
            id: "c3",
            prompt: "Do strangers see us more clearly?",
            promptTr: "Yabancılar bizi daha mı net görür?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "An unread letter gets heavier",
          speakWhenDoneTr: "Okunmamış bir mektup ağırlaşır.",
          words: [
            { answer: "an", letters: ["n", "a"] },
            { answer: "unread", letters: ["a", "d", "e", "r", "n", "u"] },
            { answer: "letter", letters: ["r", "e", "l", "e", "t", "t"] },
            { answer: "gets", letters: ["t", "e", "s", "g"] },
            { answer: "heavier", letters: ["i", "e", "a", "v", "r", "e", "h"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Would you mind just sitting there",
          speakWhenDoneTr: "Sadece orada oturur musun?",
          words: [
            { answer: "would", letters: ["l", "w", "d", "u", "o"] },
            { answer: "you", letters: ["o", "y", "u"] },
            { answer: "mind", letters: ["n", "m", "i", "d"] },
            { answer: "just", letters: ["j", "u", "t", "s"] },
            { answer: "sitting", letters: ["g", "t", "t", "i", "i", "s", "n"] },
            { answer: "there", letters: ["h", "e", "t", "e", "r"] },
          ],
        },
      ],
    },
  },
  {
    id: "c1-speaking-advice-you-didnt-ask-for",
    level: "C1",
    title: "Mentorun Öğüdü",
    titleEn: "Advice You Didn't Ask For",
    summaryTr: "Kariyerde terfi ile tutku arasında seçim yapma.",
    glossary: {
      approve: "onaylamak",
      approving: "onaylama",
      confess: "itiraf etmek",
      foolish: "aptalca",
      influence: "etki gücü",
      promotion: "terfi",
      regret: "pişmanlık",
      say: "(get a say) söz hakkı",
    },
    model: {
      contactName: "Mentor Howard",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "16:46",
          text: "Turning down the promotion was brave. Foolish, possibly, but brave.",
          textTr:
            "Terfiyi geri çevirmek cesurcaydı. Muhtemelen aptalca ama cesurca.",
        },
        {
          id: "m2",
          sender: "me",
          time: "16:47",
          text: "I'd have spent my days approving budgets instead of designing anything.",
          textTr:
            "Bir şey tasarlamak yerine günlerimi bütçe onaylayarak geçirecektim.",
        },
        {
          id: "m3",
          sender: "them",
          time: "16:49",
          text: "Someone has to approve them. And that someone gets a say in what is designed.",
          textTr:
            "Birinin onaylaması gerekiyor. O kişi neyin tasarlanacağında da söz sahibi olur.",
        },
        {
          id: "m4",
          sender: "me",
          time: "16:50",
          text: "I hadn't considered it from that angle, I must confess.",
          textTr: "İtiraf etmeliyim ki buna o açıdan bakmamıştım.",
        },
        {
          id: "m5",
          sender: "them",
          time: "16:51",
          text: "Influence rarely arrives looking like fun.",
          textTr: "Etki gücü nadiren eğlenceli bir kılıkta gelir.",
        },
        {
          id: "m6",
          sender: "me",
          time: "16:52",
          text: "Noted. But neither does regret, and I'd still choose the drawing board.",
          textTr:
            "Not ettim. Ama pişmanlık da öyle gelmez ve ben yine çizim masasını seçerdim.",
        },
      ],
    },
    practice: {
      wheel: {
        id: "wheel-1",
        instruction:
          "Spin the wheel and speak about the topic for two minutes.",
        instructionTr: "Çarkı çevir ve çıkan bölüm hakkında 2 dakika konuş.",
        items: [
          {
            id: "p1",
            prompt: "Would you accept a promotion you didn't want?",
            promptTr: "İstemediğin bir terfiyi kabul eder miydin?",
          },
          {
            id: "p2",
            prompt: "What does success mean to you?",
            promptTr: "Başarı senin için ne ifade ediyor?",
          },
          {
            id: "p3",
            prompt: "Who has influenced your career most?",
            promptTr: "Kariyerini en çok kim etkiledi?",
          },
          {
            id: "p4",
            prompt: "When have you ignored good advice?",
            promptTr: "İyi bir tavsiyeyi ne zaman görmezden geldin?",
          },
        ],
        hint: "Her bölüm için önce kısa not al, sonra yüksek sesle konuş.",
      },
      openBox: {
        id: "box-1",
        instruction: "Open a box and speak about the topic for two minutes.",
        instructionTr:
          "Bir kutuya dokun; çıkan bölüm hakkında mikrofonla 2 dakika konuş.",
        items: [
          {
            id: "b1",
            prompt: "Give honest advice to a younger colleague.",
            promptTr: "Genç bir meslektaşına dürüst tavsiye ver.",
          },
          {
            id: "b2",
            prompt: "Decline an honour graciously.",
            promptTr: "Bir onuru nezaketle geri çevir.",
          },
          {
            id: "b3",
            prompt: "Defend a choice that others call foolish.",
            promptTr: "Başkalarının aptalca bulduğu bir seçimi savun.",
          },
        ],
        hint: "Kutuları sırayla veya rastgele açabilirsin.",
      },
      randomCards: {
        id: "cards-1",
        instruction:
          "Shuffle the deck, deal a card and speak about the prompt.",
        instructionTr:
          "Desteye dokun; çıkan bölüm hakkında mikrofonla 2 dakika konuş.",
        items: [
          {
            id: "c1",
            prompt: "Is ambition a virtue?",
            promptTr: "Hırs bir erdem midir?",
          },
          {
            id: "c2",
            prompt: "Do managers forget how to create?",
            promptTr: "Yöneticiler yaratmayı unutur mu?",
          },
          {
            id: "c3",
            prompt: "Is advice ever neutral?",
            promptTr: "Tavsiye hiç tarafsız olur mu?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Influence rarely looks like fun",
          speakWhenDoneTr: "Etki gücü nadiren eğlenceli görünür.",
          words: [
            {
              answer: "influence",
              letters: ["n", "f", "u", "e", "n", "c", "e", "i", "l"],
            },
            { answer: "rarely", letters: ["a", "r", "e", "l", "r", "y"] },
            { answer: "looks", letters: ["l", "s", "o", "k", "o"] },
            { answer: "like", letters: ["k", "i", "e", "l"] },
            { answer: "fun", letters: ["n", "f", "u"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "I had not considered it from that angle",
          speakWhenDoneTr: "Buna o açıdan bakmamıştım.",
          words: [
            { answer: "i", letters: ["i"] },
            { answer: "had", letters: ["a", "d", "h"] },
            { answer: "not", letters: ["t", "n", "o"] },
            {
              answer: "considered",
              letters: ["e", "i", "s", "e", "n", "d", "c", "r", "o", "d"],
            },
            { answer: "it", letters: ["t", "i"] },
            { answer: "from", letters: ["o", "f", "r", "m"] },
            { answer: "that", letters: ["h", "t", "t", "a"] },
            { answer: "angle", letters: ["n", "a", "l", "g", "e"] },
          ],
        },
      ],
    },
  },
  {
    id: "c1-speaking-insurance-for-the-harvest",
    level: "C1",
    title: "Tohum Bankası",
    titleEn: "Insurance for the Harvest",
    summaryTr: "Gelecek için tohum saklama ve iyimserlik üzerine sohbet.",
    glossary: {
      bother: "zahmet etmek",
      desert: "çöl",
      guarding: "koruma",
      pessimism: "karamsarlık",
      stubborn: "inatçı",
      vault: "kasa dairesi",
      wheat: "buğday",
      withdrawal: "geri çekme",
    },
    model: {
      contactName: "Botanist Sven",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "me",
          time: "11:16",
          text: "It must be strange, guarding seeds you hope nobody will ever need.",
          textTr:
            "Kimsenin asla ihtiyaç duymamasını umduğunuz tohumları korumak tuhaf olmalı.",
        },
        {
          id: "m2",
          sender: "them",
          time: "11:17",
          text: "Like selling umbrellas in the desert, my wife says.",
          textTr: "Eşim, çölde şemsiye satmak gibi diyor.",
        },
        {
          id: "m3",
          sender: "me",
          time: "11:18",
          text: "Has anyone ever actually made a withdrawal?",
          textTr: "Hiç gerçekten geri çekim yapan oldu mu?",
        },
        {
          id: "m4",
          sender: "them",
          time: "11:20",
          text: "Once, after a war destroyed a collection. We returned their own wheat to them.",
          textTr:
            "Bir kez, bir savaş bir koleksiyonu yok ettikten sonra. Kendi buğdaylarını onlara iade ettik.",
        },
        {
          id: "m5",
          sender: "me",
          time: "11:22",
          text: "So the pessimism of the vault turned out to be a kind of hope.",
          textTr: "Demek ki kasanın karamsarlığı bir tür umut çıktı.",
        },
        {
          id: "m6",
          sender: "them",
          time: "11:23",
          text: "I'd call it stubborn optimism. Pessimists wouldn't bother to label the boxes.",
          textTr:
            "Ben buna inatçı iyimserlik derim. Karamsarlar kutuları etiketlemeye zahmet etmezdi.",
        },
      ],
    },
    practice: {
      wheel: {
        id: "wheel-1",
        instruction:
          "Spin the wheel and speak about the topic for two minutes.",
        instructionTr: "Çarkı çevir ve çıkan bölüm hakkında 2 dakika konuş.",
        items: [
          {
            id: "p1",
            prompt: "Are you an optimist or a pessimist?",
            promptTr: "İyimser misin, karamsar mı?",
          },
          {
            id: "p2",
            prompt: "What should humanity preserve at any cost?",
            promptTr: "İnsanlık ne pahasına olursa olsun neyi korumalı?",
          },
          {
            id: "p3",
            prompt: "How do you prepare for the unexpected?",
            promptTr: "Beklenmedik olana nasıl hazırlanırsın?",
          },
          {
            id: "p4",
            prompt: "What traditional food is disappearing?",
            promptTr: "Hangi geleneksel yiyecek kayboluyor?",
          },
        ],
        hint: "Her bölüm için önce kısa not al, sonra yüksek sesle konuş.",
      },
      openBox: {
        id: "box-1",
        instruction: "Open a box and speak about the topic for two minutes.",
        instructionTr:
          "Bir kutuya dokun; çıkan bölüm hakkında mikrofonla 2 dakika konuş.",
        items: [
          {
            id: "b1",
            prompt: "Choose five things for a time capsule.",
            promptTr: "Bir zaman kapsülü için beş şey seç.",
          },
          {
            id: "b2",
            prompt: "Persuade a donor to fund a quiet project.",
            promptTr:
              "Bir bağışçıyı göze çarpmayan bir projeyi desteklemeye ikna et.",
          },
          {
            id: "b3",
            prompt: "Interview a scientist in a remote place.",
            promptTr: "Ücra bir yerdeki bir bilim insanıyla röportaj yap.",
          },
        ],
        hint: "Kutuları sırayla veya rastgele açabilirsin.",
      },
      randomCards: {
        id: "cards-1",
        instruction:
          "Shuffle the deck, deal a card and speak about the prompt.",
        instructionTr:
          "Desteye dokun; çıkan bölüm hakkında mikrofonla 2 dakika konuş.",
        items: [
          {
            id: "c1",
            prompt: "Do we think far enough ahead?",
            promptTr: "Yeterince ileriyi düşünüyor muyuz?",
          },
          {
            id: "c2",
            prompt: "Is hope a decision?",
            promptTr: "Umut bir karar mıdır?",
          },
          {
            id: "c3",
            prompt: "Should food crops be owned by companies?",
            promptTr: "Gıda ürünleri şirketlerin malı olmalı mı?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "We returned their own wheat to them",
          speakWhenDoneTr: "Kendi buğdaylarını onlara iade ettik.",
          words: [
            { answer: "we", letters: ["e", "w"] },
            {
              answer: "returned",
              letters: ["e", "r", "t", "n", "u", "e", "d", "r"],
            },
            { answer: "their", letters: ["t", "e", "h", "i", "r"] },
            { answer: "own", letters: ["w", "o", "n"] },
            { answer: "wheat", letters: ["w", "h", "t", "a", "e"] },
            { answer: "to", letters: ["o", "t"] },
            { answer: "them", letters: ["e", "m", "h", "t"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Stubborn optimism labels the boxes",
          speakWhenDoneTr: "İnatçı iyimserlik kutuları etiketler.",
          words: [
            {
              answer: "stubborn",
              letters: ["t", "u", "b", "n", "o", "s", "r", "b"],
            },
            {
              answer: "optimism",
              letters: ["s", "p", "o", "m", "i", "i", "t", "m"],
            },
            { answer: "labels", letters: ["a", "l", "l", "s", "e", "b"] },
            { answer: "the", letters: ["h", "t", "e"] },
            { answer: "boxes", letters: ["b", "e", "x", "o", "s"] },
          ],
        },
      ],
    },
  },
  {
    id: "c1-speaking-rehearsing-a-farewell",
    level: "C1",
    title: "Veda Konuşması Provası",
    titleEn: "Rehearsing a Farewell",
    summaryTr: "Emeklilik konuşmasında samimiyet arayışı.",
    glossary: {
      achievements: "başarılar",
      brochure: "broşür",
      farewell: "veda",
      leaving: "(leaving out) dışarıda bırakma",
      particular: "belirli",
      recognise: "tanımak",
      terrified: "çok korkmuş",
    },
    model: {
      contactName: "Speechwriter Clive",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "10:15",
          text: "Your farewell speech thanks forty-one people. It reads like a phone book.",
          textTr:
            "Veda konuşman kırk bir kişiye teşekkür ediyor. Telefon rehberi gibi okunuyor.",
        },
        {
          id: "m2",
          sender: "me",
          time: "10:17",
          text: "I'm terrified of leaving somebody out.",
          textTr: "Birini unutmaktan ödüm kopuyor.",
        },
        {
          id: "m3",
          sender: "them",
          time: "10:19",
          text: "Name one person and tell us what they did on one particular afternoon.",
          textTr:
            "Tek bir kişinin adını söyle ve belirli bir öğleden sonra ne yaptığını anlat.",
        },
        {
          id: "m4",
          sender: "me",
          time: "10:21",
          text: "There was the cleaner who found me crying and quietly made us both some tea.",
          textTr:
            "Beni ağlarken bulup sessizce ikimize de çay yapan temizlik görevlisi vardı.",
        },
        {
          id: "m5",
          sender: "them",
          time: "10:22",
          text: "There's your speech. Everyone will recognise themselves in that kettle.",
          textTr: "İşte konuşman. Herkes o çaydanlıkta kendini görecek.",
        },
        {
          id: "m6",
          sender: "me",
          time: "10:23",
          text: "Then I'll begin with the tea and leave the achievements for the brochure.",
          textTr: "O zaman çayla başlar, başarıları broşüre bırakırım.",
        },
      ],
    },
    practice: {
      wheel: {
        id: "wheel-1",
        instruction:
          "Spin the wheel and speak about the topic for two minutes.",
        instructionTr: "Çarkı çevir ve çıkan bölüm hakkında 2 dakika konuş.",
        items: [
          {
            id: "p1",
            prompt: "Describe a small kindness you have never forgotten.",
            promptTr: "Hiç unutmadığın küçük bir iyiliği anlat.",
          },
          {
            id: "p2",
            prompt: "What makes a speech moving?",
            promptTr: "Bir konuşmayı dokunaklı yapan nedir?",
          },
          {
            id: "p3",
            prompt: "How would you like to be remembered at work?",
            promptTr: "İşte nasıl hatırlanmak istersin?",
          },
          {
            id: "p4",
            prompt: "Is it harder to begin or to leave?",
            promptTr: "Başlamak mı, ayrılmak mı daha zor?",
          },
        ],
        hint: "Her bölüm için önce kısa not al, sonra yüksek sesle konuş.",
      },
      openBox: {
        id: "box-1",
        instruction: "Open a box and speak about the topic for two minutes.",
        instructionTr:
          "Bir kutuya dokun; çıkan bölüm hakkında mikrofonla 2 dakika konuş.",
        items: [
          {
            id: "b1",
            prompt: "Give a farewell speech in two minutes.",
            promptTr: "İki dakikada bir veda konuşması yap.",
          },
          {
            id: "b2",
            prompt: "Thank someone who never gets thanked.",
            promptTr: "Hiç teşekkür edilmeyen birine teşekkür et.",
          },
          {
            id: "b3",
            prompt: "Help a friend improve a boring toast.",
            promptTr:
              "Bir arkadaşının sıkıcı konuşmasını geliştirmesine yardım et.",
          },
        ],
        hint: "Kutuları sırayla veya rastgele açabilirsin.",
      },
      randomCards: {
        id: "cards-1",
        instruction:
          "Shuffle the deck, deal a card and speak about the prompt.",
        instructionTr:
          "Desteye dokun; çıkan bölüm hakkında mikrofonla 2 dakika konuş.",
        items: [
          {
            id: "c1",
            prompt: "Are details more powerful than praise?",
            promptTr: "Ayrıntılar övgüden daha mı güçlüdür?",
          },
          {
            id: "c2",
            prompt: "Do you cry in public?",
            promptTr: "İnsanların önünde ağlar mısın?",
          },
          {
            id: "c3",
            prompt: "Is retirement an ending?",
            promptTr: "Emeklilik bir son mudur?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Name one person and tell their story",
          speakWhenDoneTr: "Tek bir kişinin adını söyle ve hikâyesini anlat.",
          words: [
            { answer: "name", letters: ["a", "e", "n", "m"] },
            { answer: "one", letters: ["e", "o", "n"] },
            { answer: "person", letters: ["s", "o", "e", "r", "p", "n"] },
            { answer: "and", letters: ["d", "n", "a"] },
            { answer: "tell", letters: ["t", "l", "e", "l"] },
            { answer: "their", letters: ["r", "i", "t", "e", "h"] },
            { answer: "story", letters: ["y", "t", "o", "r", "s"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "I will begin with the tea",
          speakWhenDoneTr: "Çayla başlayacağım.",
          words: [
            { answer: "i", letters: ["i"] },
            { answer: "will", letters: ["w", "l", "l", "i"] },
            { answer: "begin", letters: ["i", "n", "g", "b", "e"] },
            { answer: "with", letters: ["t", "h", "w", "i"] },
            { answer: "the", letters: ["h", "t", "e"] },
            { answer: "tea", letters: ["t", "a", "e"] },
          ],
        },
      ],
    },
  },
  {
    id: "c1-speaking-the-colleague-who-never-objects",
    level: "C1",
    title: "Sessiz Direniş",
    titleEn: "The Colleague Who Never Objects",
    summaryTr: "Toplantılarda dile getirilmeyen itirazları konuşma.",
    glossary: {
      across: "(come across) izlenim bırakmak",
      avoiding: "kaçınan",
      consent: "onay",
      mistaken: "(mistaken for) sanılmış",
      mortified: "çok utanmış",
      seething: "içten içe öfkeli",
      warmly: "içtenlikle",
    },
    model: {
      contactName: "Team Lead Adrian",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "11:24",
          text: "Everyone agreed in the meeting, so why has nothing moved since?",
          textTr:
            "Toplantıda herkes kabul etti, peki o zamandan beri neden hiçbir şey ilerlemedi?",
        },
        {
          id: "m2",
          sender: "me",
          time: "11:25",
          text: "Because silence was mistaken for consent. Half the room was seething.",
          textTr:
            "Çünkü sessizlik onay sanıldı. Odadakilerin yarısı içten içe öfkeliydi.",
        },
        {
          id: "m3",
          sender: "them",
          time: "11:26",
          text: "Then why on earth didn't anybody speak up?",
          textTr: "O zaman neden kimse sesini çıkarmadı ki?",
        },
        {
          id: "m4",
          sender: "me",
          time: "11:27",
          text: "The last person who did was thanked warmly and never invited again.",
          textTr:
            "Son itiraz edene içtenlikle teşekkür edildi ve bir daha hiç çağrılmadı.",
        },
        {
          id: "m5",
          sender: "them",
          time: "11:28",
          text: "I hadn't realised it had come across like that. I'm mortified.",
          textTr: "Böyle algılandığını fark etmemiştim. Yerin dibine girdim.",
        },
        {
          id: "m6",
          sender: "me",
          time: "11:29",
          text: "Then open the next meeting by asking what we're all avoiding.",
          textTr:
            "O zaman bir sonraki toplantıyı hepimizin neyden kaçındığını sorarak aç.",
        },
      ],
    },
    practice: {
      wheel: {
        id: "wheel-1",
        instruction:
          "Spin the wheel and speak about the topic for two minutes.",
        instructionTr: "Çarkı çevir ve çıkan bölüm hakkında 2 dakika konuş.",
        items: [
          {
            id: "p1",
            prompt: "Why do people stay silent in meetings?",
            promptTr: "İnsanlar toplantılarda neden sessiz kalır?",
          },
          {
            id: "p2",
            prompt: "How do you show that you disagree?",
            promptTr: "Aynı fikirde olmadığını nasıl gösterirsin?",
          },
          {
            id: "p3",
            prompt: "What makes a team feel safe?",
            promptTr: "Bir ekibi güvende hissettiren nedir?",
          },
          {
            id: "p4",
            prompt: "Describe a time you wish you had spoken up.",
            promptTr: "Keşke sesimi çıkarsaydım dediğin bir anı anlat.",
          },
        ],
        hint: "Her bölüm için önce kısa not al, sonra yüksek sesle konuş.",
      },
      openBox: {
        id: "box-1",
        instruction: "Open a box and speak about the topic for two minutes.",
        instructionTr:
          "Bir kutuya dokun; çıkan bölüm hakkında mikrofonla 2 dakika konuş.",
        items: [
          {
            id: "b1",
            prompt: "Object to a popular plan in a meeting.",
            promptTr: "Toplantıda herkesin sevdiği bir plana itiraz et.",
          },
          {
            id: "b2",
            prompt: "Invite quiet colleagues to share their views.",
            promptTr: "Sessiz meslektaşlarını görüşlerini paylaşmaya davet et.",
          },
          {
            id: "b3",
            prompt: "Apologise for ignoring someone's warning.",
            promptTr: "Birinin uyarısını göz ardı ettiğin için özür dile.",
          },
        ],
        hint: "Kutuları sırayla veya rastgele açabilirsin.",
      },
      randomCards: {
        id: "cards-1",
        instruction:
          "Shuffle the deck, deal a card and speak about the prompt.",
        instructionTr:
          "Desteye dokun; çıkan bölüm hakkında mikrofonla 2 dakika konuş.",
        items: [
          {
            id: "c1",
            prompt: "Is harmony overrated?",
            promptTr: "Uyum gereğinden fazla mı önemseniyor?",
          },
          {
            id: "c2",
            prompt: "Can you be honest with your boss?",
            promptTr: "Patronuna karşı dürüst olabilir misin?",
          },
          {
            id: "c3",
            prompt: "Do most meetings waste time?",
            promptTr: "Toplantıların çoğu zaman kaybı mı?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Silence was mistaken for consent",
          speakWhenDoneTr: "Sessizlik onay sanıldı.",
          words: [
            { answer: "silence", letters: ["n", "i", "s", "e", "l", "c", "e"] },
            { answer: "was", letters: ["s", "a", "w"] },
            {
              answer: "mistaken",
              letters: ["t", "m", "e", "k", "n", "s", "a", "i"],
            },
            { answer: "for", letters: ["o", "f", "r"] },
            { answer: "consent", letters: ["n", "c", "o", "e", "n", "t", "s"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Ask what we are all avoiding",
          speakWhenDoneTr: "Hepimizin neyden kaçındığını sor.",
          words: [
            { answer: "ask", letters: ["s", "a", "k"] },
            { answer: "what", letters: ["t", "w", "h", "a"] },
            { answer: "we", letters: ["e", "w"] },
            { answer: "are", letters: ["r", "e", "a"] },
            { answer: "all", letters: ["l", "l", "a"] },
            {
              answer: "avoiding",
              letters: ["v", "i", "i", "n", "g", "a", "o", "d"],
            },
          ],
        },
      ],
    },
  },
];
