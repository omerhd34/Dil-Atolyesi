import type { WritingSection } from "@/data/writings/types";

export const c2WritingSections: WritingSection[] = [
  {
    id: "c2-writing-the-art-of-understatement",
    level: "C2",
    title: "Alttan alan ironi",
    titleEn: "The art of understatement",
    summary: "Learn how to let understatement carry the irony.",
    summaryTr: "Az söyleyerek çok anlatan bir ironi kurmayı öğren.",
    glossary: {
      adjectives: "sıfat",
      buried: "gömmek",
      catastrophe: "felaket",
      dig: "kazıp çıkarmak",
      disaster: "felaket",
      floated: "yüzmek",
      horrifying: "dehşet verici",
      oddly: "tuhaf biçimde",
      piano: "piyano",
      quieter: "sessiz",
      quite: "aynen",
      unprecedented: "eşi görülmemiş",
    },
    model: {
      contactName: "Essayist Rowan",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "18:48",
          text: "You describe the flood as 'an unprecedented, horrifying catastrophe'. I felt oddly little.",
          textTr:
            "Seli 'eşi görülmemiş, dehşet verici bir felaket' diye anlatıyorsun. Tuhaf biçimde pek az şey hissettim.",
        },
        {
          id: "m2",
          sender: "me",
          time: "18:49",
          text: "Because I'd done all your feeling for you?",
          textTr: "Senin yerine bütün duyguyu ben hissettiğim için mi?",
        },
        {
          id: "m3",
          sender: "them",
          time: "18:51",
          text: "Quite. What did your grandmother say when the piano floated past?",
          textTr: "Aynen. Piyano yüzerek geçerken büyükannen ne demişti?",
        },
        {
          id: "m4",
          sender: "me",
          time: "18:52",
          text: "'Well, it did need moving.'",
          textTr: "'Eh, zaten taşınması gerekiyordu.'",
        },
        {
          id: "m5",
          sender: "them",
          time: "18:54",
          text: "And you buried that on page six, under three adjectives!",
          textTr: "Ve sen bunu altıncı sayfada üç sıfatın altına gömmüşsün!",
        },
        {
          id: "m6",
          sender: "me",
          time: "18:55",
          text: "I'll dig it out. The larger the disaster, the quieter the sentence.",
          textTr:
            "Onu gün yüzüne çıkaracağım. Felaket ne kadar büyükse cümle o kadar sessiz olmalı.",
        },
      ],
    },
    practice: {
      categorize: {
        id: "categorize-1",
        instruction: "Put the phrases in the correct groups.",
        instructionTr: "İfadeleri doğru gruplara yerleştir.",
        groups: [
          {
            id: "g1",
            title: "Understated",
            titleTr: "Alttan alan",
          },
          {
            id: "g2",
            title: "Overwritten",
            titleTr: "Aşırı süslü",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "a truly devastating blow",
            groupIndex: 1,
          },
          {
            id: "p2",
            text: "a horrifying catastrophe",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "the unspeakable agony of loss",
            groupIndex: 1,
          },
          {
            id: "p4",
            text: "Well, it did need moving.",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "The roof had other plans.",
            groupIndex: 0,
          },
          {
            id: "p6",
            text: "The evening was not a success.",
            groupIndex: 0,
          },
        ],
        hint: "Alttan alan cümleler sakin görünür, duyguyu okura bırakır.",
      },
      tips: [
        {
          en: "Let the facts be larger than the words.",
          tr: "Olayın sözcüklerden büyük kalmasına izin ver.",
        },
        {
          en: "Place the quiet line where a scream is expected.",
          tr: "Çığlık beklenen yere sessiz cümleyi koy.",
        },
        {
          en: "Cut any adjective that instructs the reader to feel.",
          tr: "Okura ne hissedeceğini buyuran sıfatları çıkar.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "Why does the grandmother's line work?",
          options: [
            "Its calm is out of proportion to the event.",
            "It explains the cause of the flood.",
            "It shows she disliked music.",
          ],
          correctIndex: 0,
          hint: "Sakinlik ile olay arasındaki orantısızlığa bak.",
        },
        {
          id: "t1-q2",
          prompt: "What was wrong with the original sentence?",
          options: [
            "It felt everything on the reader's behalf.",
            "It gave too few details about water.",
            "It was written in the wrong tense.",
          ],
          correctIndex: 0,
          hint: "Okura hissedecek bir şey bırakmıyordu.",
        },
        {
          id: "t1-q3",
          prompt: "Which is an understatement?",
          options: [
            "The surgeon was utterly destroyed.",
            "The surgeon started work at eight.",
            "The surgeon had had better mornings.",
          ],
          correctIndex: 2,
          hint: "Kötü bir günü hafif bir dille anlatan cümle.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "I felt oddly little when I read it.",
          options: [
            "You ought to feel more often.",
            "Little things please little minds.",
            "Then I've probably told you what to feel.",
          ],
          correctIndex: 2,
          hint: "Sorunu metinde ara.",
        },
        {
          id: "t2-q2",
          prompt: "Isn't the quiet version rather cold?",
          options: [
            "Not if the facts are doing the shouting.",
            "Yes, floods usually are.",
            "I'll put another log on, then.",
          ],
          correctIndex: 0,
          hint: "Alttan almanın gücünü savun.",
        },
        {
          id: "t2-q3",
          prompt: "Where should her remark go?",
          options: [
            "Into the cellar with the rest.",
            "Right after the piano floats past.",
            "She remarked it in the margin.",
          ],
          correctIndex: 1,
          hint: "Doğru anı belirt.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: [
            "the",
            "The",
            "the",
            "larger",
            "the",
            "sentence",
            "disaster,",
            "quieter",
          ],
          answer: [
            "The",
            "larger",
            "the",
            "disaster,",
            "the",
            "quieter",
            "the",
            "sentence",
          ],
          hint: "Türkçesi: Felaket ne kadar büyükse cümle o kadar sessiz.",
        },
        {
          id: "t3-q2",
          words: ["something", "feel", "the", "to", "Leave", "reader"],
          answer: ["Leave", "the", "reader", "something", "to", "feel"],
          hint: "Türkçesi: Okura hissedecek bir şey bırak.",
        },
        {
          id: "t3-q3",
          words: ["was", "calm", "Her", "whole", "story", "remark", "the"],
          answer: ["Her", "calm", "remark", "was", "the", "whole", "story"],
          hint: "Türkçesi: Sakin sözü hikâyenin tamamıydı.",
        },
      ],
    },
  },
  {
    id: "c2-writing-writing-subtext",
    level: "C2",
    title: "Söylenmeyeni yazmak",
    titleEn: "Writing subtext",
    summary: "Learn how to make readers feel what nobody says.",
    summaryTr: "Asıl meseleyi hiç anmadan hissettirmeyi öğren.",
    glossary: {
      abstract: "soyut",
      absurdly: "saçma ölçüde",
      descaled: "kireç temizlemek",
      discuss: "konuşmak",
      divorce: "boşanma",
      fills: "doldurmak",
      kettle: "su ısıtıcısı",
      matters: "önemli olmak",
      noun: "isim",
      scene: "sahne",
      waste: "ziyan",
    },
    model: {
      contactName: "Novelist Ida",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "17:42",
          text: "In your divorce scene they discuss the divorce. Isn't that a waste of a divorce?",
          textTr:
            "Boşanma sahnende boşanmayı konuşuyorlar. Boşanmayı ziyan etmek değil mi bu?",
        },
        {
          id: "m2",
          sender: "me",
          time: "17:43",
          text: "What else would they talk about?",
          textTr: "Başka neyi konuşsunlar?",
        },
        {
          id: "m3",
          sender: "them",
          time: "17:44",
          text: "The kettle. Who gets it, and why it matters so absurdly much.",
          textTr:
            "Su ısıtıcısını. Kimin alacağını ve bunun neden bu kadar saçma ölçüde önemli olduğunu.",
        },
        {
          id: "m4",
          sender: "me",
          time: "17:45",
          text: "She says, 'Take it, you never descaled it anyway.' And he says he'll buy a new one.",
          textTr:
            "Kadın 'Al, zaten hiç kirecini temizlemedin' diyor. Adam da yenisini alacağını söylüyor.",
        },
        {
          id: "m5",
          sender: "them",
          time: "17:46",
          text: "There. Nineteen years, and not one abstract noun.",
          textTr: "İşte. On dokuz yıl ve tek bir soyut isim bile yok.",
        },
        {
          id: "m6",
          sender: "me",
          time: "17:48",
          text: "And then, I think, he fills it one last time without being asked.",
          textTr: "Sonra da sanırım kimse istemeden son bir kez dolduruyor.",
        },
      ],
    },
    practice: {
      categorize: {
        id: "categorize-1",
        instruction: "Put the phrases in the correct groups.",
        instructionTr: "İfadeleri doğru gruplara yerleştir.",
        groups: [
          {
            id: "g1",
            title: "On the surface",
            titleTr: "Yüzeyde",
          },
          {
            id: "g2",
            title: "Underneath",
            titleTr: "Derinde",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "You never cared for our home.",
            groupIndex: 1,
          },
          {
            id: "p2",
            text: "I can start again without you.",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "This is my way of saying sorry.",
            groupIndex: 1,
          },
          {
            id: "p4",
            text: "He'll buy a new one.",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "Take the kettle.",
            groupIndex: 0,
          },
          {
            id: "p6",
            text: "It was never descaled.",
            groupIndex: 0,
          },
        ],
        hint: "Derindeki cümleler karakterlerin yüksek sesle söylemediği şeylerdir.",
      },
      tips: [
        {
          en: "Give the characters an object to fight over.",
          tr: "Karakterlere uğruna çekişecekleri bir nesne ver.",
        },
        {
          en: "Let an action contradict the speech.",
          tr: "Bir eylemin söylenenle çelişmesine izin ver.",
        },
        {
          en: "Resist explaining the scene afterwards.",
          tr: "Sahneyi sonradan açıklama isteğine diren.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What is the kettle standing in for?",
          options: [
            "the whole of the marriage",
            "the rising price of electricity",
            "a wedding present for a friend",
          ],
          correctIndex: 0,
          hint: "Nesnenin temsil ettiği ilişkiyi düşün.",
        },
        {
          id: "t1-q2",
          prompt: "What does his filling the kettle suggest?",
          options: [
            "tenderness he can't put into words",
            "proof that he has won the argument",
            "a sudden wish for some coffee",
          ],
          correctIndex: 0,
          hint: "Söze dökülmeyen duyguyu ara.",
        },
        {
          id: "t1-q3",
          prompt: "What would ruin the scene?",
          options: [
            "leaving the divorce unmentioned",
            "a pause before the final gesture",
            "a line explaining what the kettle means",
          ],
          correctIndex: 2,
          hint: "İpucu 3'ü hatırla.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "But they never mention the divorce!",
          options: [
            "They could mention it to a lawyer.",
            "Precisely; the kettle does it for them.",
            "Then nobody is getting married.",
          ],
          correctIndex: 1,
          hint: "Dolaylı anlatımı savun.",
        },
        {
          id: "t2-q2",
          prompt: "How will readers know he's sorry?",
          options: [
            "Sorry is on page one.",
            "I'll add 'he was sorry' in brackets.",
            "He fills the kettle without being asked.",
          ],
          correctIndex: 2,
          hint: "Eylemle göster.",
        },
        {
          id: "t2-q3",
          prompt: "Shall I explain the symbol?",
          options: [
            "It's a cymbal, not a symbol.",
            "No; explaining it would switch it off.",
            "Yes, with a labelled diagram.",
          ],
          correctIndex: 1,
          hint: "Okura alan bırak.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["Give", "object", "over", "to", "an", "fight", "them"],
          answer: ["Give", "them", "an", "object", "to", "fight", "over"],
          hint: "Türkçesi: Onlara uğruna çekişecekleri bir nesne ver.",
        },
        {
          id: "t3-q2",
          words: ["asked", "being", "without", "filled", "kettle", "He", "the"],
          answer: [
            "He",
            "filled",
            "the",
            "kettle",
            "without",
            "being",
            "asked",
          ],
          hint: "Türkçesi: Kimse istemeden su ısıtıcısını doldurdu.",
        },
        {
          id: "t3-q3",
          words: ["gesture", "speech", "the", "the", "Let", "contradict"],
          answer: ["Let", "the", "gesture", "contradict", "the", "speech"],
          hint: "Türkçesi: Hareketin sözle çelişmesine izin ver.",
        },
      ],
    },
  },
  {
    id: "c2-writing-drafting-a-manifesto",
    level: "C2",
    title: "Manifesto yazmak",
    titleEn: "Drafting a manifesto",
    summary:
      "Learn how to write a manifesto that burns and still means something.",
    summaryTr: "Ateşli ama içi dolu bir manifesto yazmayı öğren.",
    glossary: {
      against: "karşı",
      bind: "bağlamak",
      charge: "ücret istemek",
      favour: "destek",
      marvellous: "harika",
      mediocrity: "vasatlık",
      opposite: "karşıt",
      position: "duruş",
      reject: "reddetmek",
      theatres: "tiyatro",
      ticket: "bilet",
      usher: "yer gösterici",
    },
    model: {
      contactName: "Collective Member Yann",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "13:47",
          text: "'We reject mediocrity in all its forms.' Who, may I ask, is in favour of it?",
          textTr:
            "'Vasatlığın her türlüsünü reddediyoruz.' Sorabilir miyim, onu savunan kim?",
        },
        {
          id: "m2",
          sender: "me",
          time: "13:49",
          text: "Point taken. If nobody could sign the opposite, it isn't a position.",
          textTr:
            "Haklısın. Tersini kimse imzalayamıyorsa bu bir duruş değildir.",
        },
        {
          id: "m3",
          sender: "them",
          time: "13:50",
          text: "So what are we actually against?",
          textTr: "Peki gerçekte neye karşıyız?",
        },
        {
          id: "m4",
          sender: "me",
          time: "13:52",
          text: "Theatres that charge more for a drink than they pay an usher per hour.",
          textTr:
            "Bir içeceğe, yer göstericiye saatlik ödediğinden fazlasını isteyen tiyatrolara.",
        },
        {
          id: "m5",
          sender: "them",
          time: "13:53",
          text: "Now they'll hate us. Marvellous.",
          textTr: "Şimdi bizden nefret edecekler. Harika.",
        },
        {
          id: "m6",
          sender: "me",
          time: "13:54",
          text: "And we must bind ourselves, too: no ticket of ours will ever cost more than a sandwich.",
          textTr:
            "Kendimizi de bağlamalıyız: Hiçbir biletimiz bir sandviçten pahalı olmayacak.",
        },
      ],
    },
    practice: {
      categorize: {
        id: "categorize-1",
        instruction: "Put the phrases in the correct groups.",
        instructionTr: "İfadeleri doğru gruplara yerleştir.",
        groups: [
          {
            id: "g1",
            title: "Takes a position",
            titleTr: "Bir duruş sergileyen",
          },
          {
            id: "g2",
            title: "Costs nothing to say",
            titleTr: "Söylemesi bedava olan",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "Art is for everyone.",
            groupIndex: 1,
          },
          {
            id: "p2",
            text: "We reject mediocrity.",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "We believe in excellence.",
            groupIndex: 1,
          },
          {
            id: "p4",
            text: "We will publish every salary.",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "No ticket above the price of a sandwich.",
            groupIndex: 0,
          },
          {
            id: "p6",
            text: "We refuse sponsorship from casinos.",
            groupIndex: 0,
          },
        ],
        hint: "Duruş sergileyen cümlenin tersini birileri savunabilir.",
      },
      tips: [
        {
          en: "Test each line by imagining its opposite.",
          tr: "Her cümleyi tersini hayal ederek sına.",
        },
        {
          en: "Bind yourselves, not only your enemies.",
          tr: "Yalnızca karşıtlarını değil, kendini de bağla.",
        },
        {
          en: "Prefer verbs in the present tense and active voice.",
          tr: "Geniş zamanı ve etken çatıyı tercih et.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What is the 'opposite test' for?",
          options: [
            "choosing the angriest adjective",
            "checking the grammar of a slogan",
            "finding lines that say nothing",
          ],
          correctIndex: 2,
          hint: "Kimsenin karşı çıkmayacağı cümleyi yakalamak.",
        },
        {
          id: "t1-q2",
          prompt: "What does the sandwich line add?",
          options: [
            "a promise that costs the writers something",
            "an attack on the ushers",
            "a joke about theatre food",
          ],
          correctIndex: 0,
          hint: "Kendini bağlamanın değeri.",
        },
        {
          id: "t1-q3",
          prompt: "What does 'point taken' mean?",
          options: [
            "The pencil has gone missing.",
            "You have stolen my idea.",
            "I accept your criticism.",
          ],
          correctIndex: 2,
          hint: "Eleştiriyi kabul etme kalıbı.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "'We believe in excellence.' Good, no?",
          options: [
            "Excellent beliefs are rare birds.",
            "Would anyone sign the opposite?",
            "Believe it when you see it.",
          ],
          correctIndex: 1,
          hint: "Ters testini uygula.",
        },
        {
          id: "t2-q2",
          prompt: "They'll hate us for this.",
          options: [
            "We'll send them flowers first.",
            "Then at last we've said something.",
            "Hatred is spelled with one t.",
          ],
          correctIndex: 1,
          hint: "Duruşun bedelini kabul et.",
        },
        {
          id: "t2-q3",
          prompt: "What do we promise in return?",
          options: [
            "Tickets no dearer than a sandwich.",
            "We return on the last train.",
            "Promises, promises, as they say.",
          ],
          correctIndex: 0,
          hint: "Bağlayıcı bir söz ver.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["of", "the", "line", "every", "opposite", "Imagine"],
          answer: ["Imagine", "the", "opposite", "of", "every", "line"],
          hint: "Türkçesi: Her cümlenin tersini hayal et.",
        },
        {
          id: "t3-q2",
          words: ["single", "We", "will", "every", "salary", "publish"],
          answer: ["We", "will", "publish", "every", "single", "salary"],
          hint: "Türkçesi: Her maaşı tek tek yayımlayacağız.",
        },
        {
          id: "t3-q3",
          words: ["its", "A", "manifesto", "also", "should", "bind", "authors"],
          answer: [
            "A",
            "manifesto",
            "should",
            "also",
            "bind",
            "its",
            "authors",
          ],
          hint: "Türkçesi: Bir manifesto yazarlarını da bağlamalı.",
        },
      ],
    },
  },
  {
    id: "c2-writing-creating-an-unreliable-narrator",
    level: "C2",
    title: "Güvenilmez anlatıcı",
    titleEn: "Creating an unreliable narrator",
    summary: "Learn how to build a narrator the reader learns to doubt.",
    summaryTr: "Okurun yavaş yavaş kuşkulanacağı bir anlatıcı kurmayı öğren.",
    glossary: {
      afraid: "korkmuş",
      barely: "pek az",
      brick: "tuğla",
      damp: "rutubet",
      insist: "ısrar etmek",
      lies: "yalan söylemek",
      mentions: "söz etmek",
      narrator: "anlatıcı",
      passing: "laf arası",
      pleasure: "zevk",
      shade: "azıcık",
      suspicion: "kuşku",
    },
    model: {
      contactName: "Workshop Leader Amos",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "12:41",
          text: "Your narrator lies on page one, and we know it by line three. Where's the pleasure in that?",
          textTr:
            "Anlatıcın ilk sayfada yalan söylüyor ve biz bunu üçüncü satırda anlıyoruz. Bunun tadı nerede?",
        },
        {
          id: "m2",
          sender: "me",
          time: "12:42",
          text: "I was afraid readers would miss it.",
          textTr: "Okurların kaçırmasından korktum.",
        },
        {
          id: "m3",
          sender: "them",
          time: "12:43",
          text: "Let them. Suspicion should arrive like damp, not like a brick.",
          textTr:
            "Bırak kaçırsınlar. Kuşku tuğla gibi değil, rutubet gibi gelmeli.",
        },
        {
          id: "m4",
          sender: "me",
          time: "12:44",
          text: "Then he might insist, a shade too often, that he barely knew the woman.",
          textTr:
            "O zaman kadını pek tanımadığını biraz fazla sık vurgulayabilir.",
        },
        {
          id: "m5",
          sender: "them",
          time: "12:46",
          text: "And yet?",
          textTr: "Ama?",
        },
        {
          id: "m6",
          sender: "me",
          time: "12:48",
          text: "And yet he mentions, in passing, how she took her tea.",
          textTr: "Ama çayını nasıl içtiğinden laf arasında söz eder.",
        },
      ],
    },
    practice: {
      categorize: {
        id: "categorize-1",
        instruction: "Put the phrases in the correct groups.",
        instructionTr: "İfadeleri doğru gruplara yerleştir.",
        groups: [
          {
            id: "g1",
            title: "Slow doubt",
            titleTr: "Yavaş yavaş gelen kuşku",
          },
          {
            id: "g2",
            title: "Instant giveaway",
            titleTr: "Anında ele veren",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "He laughed like a villain.",
            groupIndex: 1,
          },
          {
            id: "p2",
            text: "The police already have his photo.",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "He knows how she took her tea.",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "'I am a liar,' he said.",
            groupIndex: 1,
          },
          {
            id: "p5",
            text: "He insists a shade too often.",
            groupIndex: 0,
          },
          {
            id: "p6",
            text: "Two dates don't quite match.",
            groupIndex: 0,
          },
        ],
        hint: "Yavaş kuşku küçük bir çelişkiden doğar.",
      },
      tips: [
        {
          en: "Let him deny something nobody has alleged.",
          tr: "Kimsenin iddia etmediği bir şeyi inkâr etsin.",
        },
        {
          en: "Plant one intimate detail he shouldn't know.",
          tr: "Bilmemesi gereken özel bir ayrıntı yerleştir.",
        },
        {
          en: "Give him a reason to deceive himself, too.",
          tr: "Kendini de kandırması için ona bir neden ver.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What does 'a shade too often' mean?",
          options: [
            "only under a tree",
            "in every other chapter",
            "slightly more than is natural",
          ],
          correctIndex: 2,
          hint: "Küçük bir fazlalık.",
        },
        {
          id: "t1-q2",
          prompt: "Why is the tea detail so telling?",
          options: [
            "It contradicts his claim of distance.",
            "It proves that she disliked coffee.",
            "It sets the story in England.",
          ],
          correctIndex: 0,
          hint: "Pek tanımadığını söylediğini hatırla.",
        },
        {
          id: "t1-q3",
          prompt: "What does the 'damp' image recommend?",
          options: [
            "doubt that seeps in gradually",
            "scenes set in wet weather",
            "a shock at the very beginning",
          ],
          correctIndex: 0,
          hint: "Rutubetin nasıl yayıldığını düşün.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "Won't readers miss the clue?",
          options: [
            "Miss Clue lives upstairs.",
            "Some will, and they'll enjoy rereading.",
            "Then I'll print it in red.",
          ],
          correctIndex: 1,
          hint: "İnceliği savun.",
        },
        {
          id: "t2-q2",
          prompt: "How do we begin to doubt him?",
          options: [
            "We begin on a wet Tuesday.",
            "He denies what nobody has suggested.",
            "By doubting the printer first.",
          ],
          correctIndex: 1,
          hint: "Bir teknik ver.",
        },
        {
          id: "t2-q3",
          prompt: "Does he know that he's lying?",
          options: [
            "He lies on the sofa, mostly.",
            "The narrator was not available.",
            "Only half, which makes him human.",
          ],
          correctIndex: 2,
          hint: "Karmaşık bir gerekçe sun.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["slowly", "damp", "like", "arrive", "should", "Suspicion"],
          answer: ["Suspicion", "should", "arrive", "slowly", "like", "damp"],
          hint: "Türkçesi: Kuşku rutubet gibi yavaşça gelmeli.",
        },
        {
          id: "t3-q2",
          words: ["nobody", "what", "denies", "has", "alleged", "He"],
          answer: ["He", "denies", "what", "nobody", "has", "alleged"],
          hint: "Türkçesi: Kimsenin iddia etmediğini inkâr ediyor.",
        },
        {
          id: "t3-q3",
          words: ["He", "he", "insists", "knew", "barely", "her", "that"],
          answer: ["He", "insists", "that", "he", "barely", "knew", "her"],
          hint: "Türkçesi: Onu pek tanımadığında ısrar ediyor.",
        },
      ],
    },
  },
  {
    id: "c2-writing-writing-a-pastiche",
    level: "C2",
    title: "Pastiş",
    titleEn: "Writing a pastiche",
    summary: "Learn how to imitate a style from the inside.",
    summaryTr:
      "Bir yazarın üslubunu ezberden değil, mantığından taklit etmeyi öğren.",
    glossary: {
      bench: "bank",
      brevity: "kısalık",
      costume: "kostüm",
      delayed: "geciktirmek",
      exactly: "aynen",
      fail: "başaramamak",
      hardly: "pek az",
      matter: "önemli olmak",
      pastiche: "pastiş",
      voice: "ses",
      whisky: "viski",
      wound: "yara",
    },
    model: {
      contactName: "Parody Club",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "10:48",
          text: "Your Hemingway pastiche is all short sentences and whisky. It's a costume, not a voice.",
          textTr:
            "Hemingway pastişin kısa cümle ve viskiden ibaret. Bu bir ses değil, kostüm.",
        },
        {
          id: "m2",
          sender: "me",
          time: "10:49",
          text: "What did I fail to hear?",
          textTr: "Neyi duyamadım?",
        },
        {
          id: "m3",
          sender: "them",
          time: "10:51",
          text: "The things his people can't bring themselves to say. The brevity is a wound.",
          textTr:
            "Karakterlerinin bir türlü söyleyemediklerini. O kısalık bir yaradır.",
        },
        {
          id: "m4",
          sender: "me",
          time: "10:52",
          text: "So if he wrote about a delayed bus, the bus would hardly matter.",
          textTr:
            "Yani geciken bir otobüsü yazsaydı otobüsün pek önemi olmazdı.",
        },
        {
          id: "m5",
          sender: "them",
          time: "10:53",
          text: "Exactly. Go on.",
          textTr: "Aynen. Devam et.",
        },
        {
          id: "m6",
          sender: "me",
          time: "10:54",
          text: "'The bus did not come. We did not talk about the other thing. It was a good bench.'",
          textTr: "'Otobüs gelmedi. Öbür şeyi konuşmadık. Güzel bir banktı.'",
        },
      ],
    },
    practice: {
      categorize: {
        id: "categorize-1",
        instruction: "Put the phrases in the correct groups.",
        instructionTr: "İfadeleri doğru gruplara yerleştir.",
        groups: [
          {
            id: "g1",
            title: "The costume",
            titleTr: "Kostüm",
          },
          {
            id: "g2",
            title: "The voice",
            titleTr: "Ses",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "why he leaves things out",
            groupIndex: 1,
          },
          {
            id: "p2",
            text: "short sentences for their own sake",
            groupIndex: 0,
          },
          {
            id: "p3",
            text: "what the characters avoid",
            groupIndex: 1,
          },
          {
            id: "p4",
            text: "copying his favourite words",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "whisky in every scene",
            groupIndex: 0,
          },
          {
            id: "p6",
            text: "how the rhythm hides pain",
            groupIndex: 1,
          },
        ],
        hint: "Ses, üslubun ardındaki nedenle ilgilidir.",
      },
      tips: [
        {
          en: "Ask why the author writes that way.",
          tr: "Yazarın neden öyle yazdığını sor.",
        },
        {
          en: "Apply the style to an unlikely subject.",
          tr: "Üslubu beklenmedik bir konuya uygula.",
        },
        {
          en: "Imitate with affection, or it turns sour.",
          tr: "Sevgiyle taklit et, yoksa ekşir.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What does 'the brevity is a wound' suggest?",
          options: [
            "The sentences need more commas.",
            "The short style conceals pain.",
            "The author wrote in hospital.",
          ],
          correctIndex: 1,
          hint: "Üslubun ardındaki duyguyu düşün.",
        },
        {
          id: "t1-q2",
          prompt: "Why is the bench line effective?",
          options: [
            "It praises a trifle to avoid the real subject.",
            "It finally explains what went wrong.",
            "It gives useful travel advice.",
          ],
          correctIndex: 0,
          hint: "Asıl konudan kaçışı fark et.",
        },
        {
          id: "t1-q3",
          prompt: "How does pastiche differ from copying?",
          options: [
            "It reproduces whole pages exactly.",
            "It always sets out to insult.",
            "It writes something new in an old voice.",
          ],
          correctIndex: 2,
          hint: "Yeni içerik, tanıdık ses.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "It's a costume, not a voice.",
          options: [
            "Voices rarely wear hats.",
            "It fits me across the shoulders.",
            "Then I've copied the clothes and missed the man.",
          ],
          correctIndex: 2,
          hint: "Eleştiriyi kavradığını göster.",
        },
        {
          id: "t2-q2",
          prompt: "What should I imitate?",
          options: [
            "The reason behind the rhythm.",
            "His signature, very carefully.",
            "Anything with a good beard.",
          ],
          correctIndex: 0,
          hint: "Yüzeyin ötesini göster.",
        },
        {
          id: "t2-q3",
          prompt: "Which subject shall I choose?",
          options: [
            "Something he'd never have touched.",
            "English, with some geography.",
            "Subject to availability, I fear.",
          ],
          correctIndex: 0,
          hint: "Beklenmedik bir konu öner.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["talk", "the", "We", "not", "did", "other", "about", "thing"],
          answer: [
            "We",
            "did",
            "not",
            "talk",
            "about",
            "the",
            "other",
            "thing",
          ],
          hint: "Türkçesi: Öbür şeyi konuşmadık.",
        },
        {
          id: "t3-q2",
          words: ["writes", "why", "the", "way", "that", "Ask", "author"],
          answer: ["Ask", "why", "the", "author", "writes", "that", "way"],
          hint: "Türkçesi: Yazarın neden öyle yazdığını sor.",
        },
        {
          id: "t3-q3",
          words: ["bus", "hardly", "The", "would", "matter", "delayed"],
          answer: ["The", "delayed", "bus", "would", "hardly", "matter"],
          hint: "Türkçesi: Geciken otobüsün pek önemi olmazdı.",
        },
      ],
    },
  },
  {
    id: "c2-writing-deliberate-ambiguity-in-diplomacy",
    level: "C2",
    title: "Bilinçli belirsizlik",
    titleEn: "Deliberate ambiguity in diplomacy",
    summary: "Learn how diplomats use ambiguity on purpose.",
    summaryTr: "Bir metinde belirsizliği araç olarak kullanmayı öğren.",
    glossary: {
      disagree: "anlaşamamak",
      dishonest: "dürüst olmayan",
      fooled: "kandırmak",
      grammar: "dil bilgisi",
      occupied: "işgal etmek",
      prefer: "tercih etmek",
      progress: "ilerleme",
      quarrel: "tartışmak",
      removed: "çıkarmak",
      states: "devlet",
      territories: "toprak",
      withdraw: "çekilmek",
    },
    model: {
      contactName: "Treaty Drafter Solveig",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "10:01",
          text: "The text says that both states will withdraw 'from occupied territories'. Which ones?",
          textTr:
            "Metinde iki devletin 'işgal edilmiş topraklardan' çekileceği yazıyor. Hangilerinden?",
        },
        {
          id: "m2",
          sender: "me",
          time: "10:03",
          text: "That is the question the missing 'the' was removed in order not to answer.",
          textTr: "Eksik 'the', tam da bu soruyu cevaplamamak için çıkarıldı.",
        },
        {
          id: "m3",
          sender: "them",
          time: "10:05",
          text: "Isn't that simply dishonest?",
          textTr: "Bu düpedüz dürüstlükten uzak değil mi?",
        },
        {
          id: "m4",
          sender: "me",
          time: "10:06",
          text: "It would be, if either side had been fooled. Both know, and both prefer it to war.",
          textTr:
            "Taraflardan biri kandırılmış olsaydı öyle olurdu. İkisi de biliyor ve savaşa tercih ediyor.",
        },
        {
          id: "m5",
          sender: "them",
          time: "10:08",
          text: "And in ten years, when they disagree?",
          textTr: "Ya on yıl sonra anlaşamadıklarında?",
        },
        {
          id: "m6",
          sender: "me",
          time: "10:10",
          text: "Then they'll quarrel over grammar, which I'd call progress.",
          textTr:
            "O zaman dil bilgisi üzerine tartışırlar; ben buna ilerleme derim.",
        },
      ],
    },
    practice: {
      categorize: {
        id: "categorize-1",
        instruction: "Put the phrases in the correct groups.",
        instructionTr: "İfadeleri doğru gruplara yerleştir.",
        groups: [
          {
            id: "g1",
            title: "Useful ambiguity",
            titleTr: "İşe yarar belirsizlik",
          },
          {
            id: "g2",
            title: "Harmful ambiguity",
            titleTr: "Zararlı belirsizlik",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "keeps talks alive",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "buys time for trust",
            groupIndex: 0,
          },
          {
            id: "p3",
            text: "known to both sides",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "confuses rescue workers",
            groupIndex: 1,
          },
          {
            id: "p5",
            text: "hides a cost from one party",
            groupIndex: 1,
          },
          {
            id: "p6",
            text: "conceals who must pay",
            groupIndex: 1,
          },
        ],
        hint: "Zararlı belirsizlik birini bilgisiz bırakır.",
      },
      tips: [
        {
          en: "Know exactly what you are leaving open.",
          tr: "Neyi açık bıraktığını tam olarak bil.",
        },
        {
          en: "Never be vague about safety or money.",
          tr: "Güvenlik veya para konusunda asla muğlak olma.",
        },
        {
          en: "Record privately why the wording was chosen.",
          tr: "İfadenin neden seçildiğini ayrıca kayda geçir.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What does the missing article achieve?",
          options: [
            "It leaves the extent of withdrawal open.",
            "It corrects an embarrassing error.",
            "It shortens the treaty considerably.",
          ],
          correctIndex: 0,
          hint: "Hangi topraklar sorusunu düşün.",
        },
        {
          id: "t1-q2",
          prompt: "Why isn't it deception, in her view?",
          options: [
            "Diplomats are never held responsible.",
            "The treaty will never be published.",
            "Both parties understand what is unresolved.",
          ],
          correctIndex: 2,
          hint: "Kandırılan kimse olmaması.",
        },
        {
          id: "t1-q3",
          prompt: "What is the irony in the last message?",
          options: [
            "The treaty contains no grammar at all.",
            "Grammar is more dangerous than war.",
            "Quarrelling over grammar beats fighting.",
          ],
          correctIndex: 2,
          hint: "İlerleme sözcüğüne dikkat et.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "Which territories does it mean?",
          options: [
            "The ones with better weather.",
            "It means a great deal to me.",
            "The text is silent on that, by design.",
          ],
          correctIndex: 2,
          hint: "Belirsizliğin kasıtlı olduğunu söyle.",
        },
        {
          id: "t2-q2",
          prompt: "Isn't this dishonest?",
          options: [
            "Only if one side were unaware of it.",
            "Dishonesty has two s's.",
            "Honestly, it's half past nine.",
          ],
          correctIndex: 0,
          hint: "Ayrımı koy.",
        },
        {
          id: "t2-q3",
          prompt: "Should the evacuation route be vague, too?",
          options: [
            "Never; lives depend on that sentence.",
            "Yes, for a touch of mystery.",
            "Routes are always a bit windy.",
          ],
          correctIndex: 0,
          hint: "Güvenlikte açıklığı savun.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["know", "remains", "what", "unresolved", "sides", "Both"],
          answer: ["Both", "sides", "know", "what", "remains", "unresolved"],
          hint: "Türkçesi: İki taraf da neyin çözülmediğini biliyor.",
        },
        {
          id: "t3-q2",
          words: ["about", "vague", "money", "safety", "be", "or", "Never"],
          answer: ["Never", "be", "vague", "about", "safety", "or", "money"],
          hint: "Türkçesi: Güvenlik veya para konusunda asla muğlak olma.",
        },
        {
          id: "t3-q3",
          words: ["would", "quarrel", "over", "grammar", "rather", "They"],
          answer: ["They", "would", "rather", "quarrel", "over", "grammar"],
          hint: "Türkçesi: Dil bilgisi üzerine tartışmayı yeğlerler.",
        },
      ],
    },
  },
  {
    id: "c2-writing-writing-aphorisms",
    level: "C2",
    title: "Özdeyiş yazmak",
    titleEn: "Writing aphorisms",
    summary: "Learn how to be exact and surprising in one sentence.",
    summaryTr: "Tek cümlede hem kesin hem şaşırtıcı olmayı öğren.",
    glossary: {
      absence: "yokluk",
      aphorism: "özdeyiş",
      argue: "tartışmak",
      dentist: "dişçi",
      except: "dışında",
      forgive: "bağışlamak",
      journey: "yolculuk",
      mug: "kupa",
      nail: "çivi",
      nasty: "acımasız",
      sleeve: "kol",
      slides: "kaymak",
      smooth: "pürüzsüz",
    },
    model: {
      contactName: "Aphorist Lucien",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "11:30",
          text: "'Life is a journey.' My dentist has it on a mug.",
          textTr: "'Hayat bir yolculuktur.' Dişçimin kupasında yazıyor.",
        },
        {
          id: "m2",
          sender: "me",
          time: "11:32",
          text: "Too smooth? It slides off the mind.",
          textTr: "Fazla mı pürüzsüz? Zihinden kayıp gidiyor.",
        },
        {
          id: "m3",
          sender: "them",
          time: "11:33",
          text: "An aphorism should catch, like a sleeve on a nail.",
          textTr: "Özdeyiş, çiviye takılan kol gibi takılmalı.",
        },
        {
          id: "m4",
          sender: "me",
          time: "11:35",
          text: "'We forgive the dead for everything except their absence.'",
          textTr: "'Ölüleri her şey için bağışlarız, yoklukları dışında.'",
        },
        {
          id: "m5",
          sender: "them",
          time: "11:36",
          text: "Oh, that's nasty. Is it true?",
          textTr: "Of, bu acımasız. Doğru mu peki?",
        },
        {
          id: "m6",
          sender: "me",
          time: "11:37",
          text: "True enough to argue with, which may be the most one sentence can hope for.",
          textTr:
            "Tartışılacak kadar doğru; tek bir cümlenin umabileceği de belki budur.",
        },
      ],
    },
    practice: {
      categorize: {
        id: "categorize-1",
        instruction: "Put the phrases in the correct groups.",
        instructionTr: "İfadeleri doğru gruplara yerleştir.",
        groups: [
          {
            id: "g1",
            title: "It catches",
            titleTr: "Akla takılan",
          },
          {
            id: "g2",
            title: "It slides off",
            titleTr: "Akıldan kayan",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "We forgive the dead all but their absence.",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "Advice is nostalgia with a pointing finger.",
            groupIndex: 0,
          },
          {
            id: "p3",
            text: "Life is a journey.",
            groupIndex: 1,
          },
          {
            id: "p4",
            text: "The honest clock is the one that stopped.",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "Everything happens for a reason.",
            groupIndex: 1,
          },
          {
            id: "p6",
            text: "Follow your dreams.",
            groupIndex: 1,
          },
        ],
        hint: "Akla takılanlar beklentiyi cümlenin sonunda bozar.",
      },
      tips: [
        {
          en: "Put the surprise in the last words.",
          tr: "Sürprizi son sözcüklere yerleştir.",
        },
        {
          en: "Cut until removing one more word would break it.",
          tr: "Bir sözcük daha çıkarınca bozulacak noktaya kadar kısalt.",
        },
        {
          en: "Distrust any line that flatters the reader.",
          tr: "Okuru pohpohlayan cümleye güvenme.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What does the nail image demand of an aphorism?",
          options: [
            "a comforting softness",
            "a very long sentence",
            "a small, useful resistance",
          ],
          correctIndex: 2,
          hint: "Takılan kolun yarattığı duraksama.",
        },
        {
          id: "t1-q2",
          prompt: "Where does the surprise fall in the line about the dead?",
          options: ["on 'everything'", "on 'their absence'", "on 'we forgive'"],
          correctIndex: 1,
          hint: "Cümlenin sonuna bak.",
        },
        {
          id: "t1-q3",
          prompt: "Why distrust a flattering line?",
          options: [
            "It pleases without revealing anything.",
            "It is usually too difficult.",
            "It offends the average reader.",
          ],
          correctIndex: 0,
          hint: "Pohpohlamanın boşluğunu düşün.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "'Life is a journey', perhaps?",
          options: [
            "It's been on too many mugs to hurt anyone.",
            "Mine is mostly a waiting room at the dentist's.",
            "A single or a return?",
          ],
          correctIndex: 0,
          hint: "Klişe olduğunu belirt.",
        },
        {
          id: "t2-q2",
          prompt: "Is it actually true?",
          options: [
            "True enough to start an argument.",
            "It's actually on a Tuesday.",
            "Truth is stranger than furniture.",
          ],
          correctIndex: 0,
          hint: "Özdeyişin ölçütünü söyle.",
        },
        {
          id: "t2-q3",
          prompt: "How do I know when to stop cutting?",
          options: [
            "When losing one more word would break it.",
            "When the scissors get tired.",
            "At the red light, usually.",
          ],
          correctIndex: 0,
          hint: "İpucu 2'yi uygula.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["in", "last", "words", "surprise", "the", "Put", "the"],
          answer: ["Put", "the", "surprise", "in", "the", "last", "words"],
          hint: "Türkçesi: Sürprizi son sözcüklere koy.",
        },
        {
          id: "t3-q2",
          words: [
            "that",
            "line",
            "the",
            "flatters",
            "Distrust",
            "any",
            "reader",
          ],
          answer: [
            "Distrust",
            "any",
            "line",
            "that",
            "flatters",
            "the",
            "reader",
          ],
          hint: "Türkçesi: Okuru pohpohlayan her cümleden kuşkulan.",
        },
        {
          id: "t3-q3",
          words: [
            "almost",
            "for",
            "the",
            "forgive",
            "dead",
            "everything",
            "We",
          ],
          answer: [
            "We",
            "forgive",
            "the",
            "dead",
            "for",
            "almost",
            "everything",
          ],
          hint: "Türkçesi: Ölüleri neredeyse her şey için bağışlarız.",
        },
      ],
    },
  },
  {
    id: "c2-writing-the-personal-essay",
    level: "C2",
    title: "Kişisel deneme",
    titleEn: "The personal essay",
    summary: "Learn how to turn private experience into a shared question.",
    summaryTr:
      "Kişisel bir olayı okuru ilgilendiren bir soruya dönüştürmeyi öğren.",
    glossary: {
      attention: "dikkat",
      candid: "açık yürekli",
      chapter: "bölüm",
      drawer: "çekmece",
      envelopes: "zarf",
      happened: "başa gelmek",
      hospital: "hastane",
      painful: "acı verici",
      unopened: "açılmamış",
      voicemail: "sesli mesaj",
      wondering: "merak etmek",
    },
    model: {
      contactName: "Editor Marguerite",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "14:54",
          text: "It's candid, it's painful, and I finished it wondering why you'd told me.",
          textTr:
            "Açık yürekli, acı verici; bitirdiğimde bunu bana neden anlattığını merak ettim.",
        },
        {
          id: "m2",
          sender: "me",
          time: "14:55",
          text: "Because it happened to me?",
          textTr: "Başıma geldiği için mi?",
        },
        {
          id: "m3",
          sender: "them",
          time: "14:56",
          text: "That's why you wrote it. It isn't yet why I should read it.",
          textTr: "O, senin yazma nedenin. Henüz benim okuma nedenim değil.",
        },
        {
          id: "m4",
          sender: "me",
          time: "14:58",
          text: "I kept my father's voicemail for six years without playing it. Perhaps the question is what we keep unopened.",
          textTr:
            "Babamın sesli mesajını altı yıl dinlemeden sakladım. Belki soru, neleri açmadan sakladığımızdır.",
        },
        {
          id: "m5",
          sender: "them",
          time: "15:00",
          text: "Now you've got my attention, and my own drawer of envelopes.",
          textTr:
            "Şimdi dikkatimi çektin; üstelik kendi zarf çekmecemi de hatırlattın.",
        },
        {
          id: "m6",
          sender: "me",
          time: "15:02",
          text: "Then the hospital chapter can go. It was true, but it wasn't about that.",
          textTr:
            "O hâlde hastane bölümü gidebilir. Doğruydu ama konusu bu değildi.",
        },
      ],
    },
    practice: {
      categorize: {
        id: "categorize-1",
        instruction: "Put the phrases in the correct groups.",
        instructionTr: "İfadeleri doğru gruplara yerleştir.",
        groups: [
          {
            id: "g1",
            title: "Diary",
            titleTr: "Günlük",
          },
          {
            id: "g2",
            title: "Essay",
            titleTr: "Deneme",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "What do we keep unopened?",
            groupIndex: 1,
          },
          {
            id: "p2",
            text: "written to include a stranger",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "written to relieve the writer",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "every detail in order",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "It happened to me.",
            groupIndex: 0,
          },
          {
            id: "p6",
            text: "only what serves the question",
            groupIndex: 1,
          },
        ],
        hint: "Deneme, yabancı bir okuru da içine alan bir soru kurar.",
      },
      tips: [
        {
          en: "Find the question your story is asking.",
          tr: "Hikâyenin sorduğu soruyu bul.",
        },
        {
          en: "Cut what is true but beside the point.",
          tr: "Doğru ama konu dışı olanı çıkar.",
        },
        {
          en: "Be harder on yourself than on others.",
          tr: "Başkalarından çok kendine karşı sert ol.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What was missing from the first draft?",
          options: [
            "honesty about painful events",
            "a reason for a stranger to care",
            "a chapter set in a hospital",
          ],
          correctIndex: 1,
          hint: "Editörün ilk tepkisine bak.",
        },
        {
          id: "t1-q2",
          prompt: "Why does the hospital chapter go?",
          options: [
            "It was too well written to keep.",
            "It doesn't serve the essay's question.",
            "It turned out to be invented.",
          ],
          correctIndex: 1,
          hint: "Doğru olması yeterli değildi.",
        },
        {
          id: "t1-q3",
          prompt: "What does the 'drawer of envelopes' show?",
          options: [
            "The reader has recognised herself.",
            "The post has not been delivered.",
            "The editor's office is untidy.",
          ],
          correctIndex: 0,
          hint: "Okurun kendi hayatıyla bağ kurması.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "But it really happened!",
          options: [
            "I don't doubt it. What does it ask, though?",
            "Really is an adverb, technically.",
            "Then it can't happen twice.",
          ],
          correctIndex: 0,
          hint: "Olayın ötesindeki soruyu iste.",
        },
        {
          id: "t2-q2",
          prompt: "Must I cut the hospital scene?",
          options: [
            "Only a surgeon should cut there.",
            "If it doesn't serve the question, yes.",
            "Visiting hours end at eight.",
          ],
          correctIndex: 1,
          hint: "Ölçütü belirt.",
        },
        {
          id: "t2-q3",
          prompt: "I come across rather badly here.",
          options: [
            "Good; that's why I trusted you.",
            "Then come across the other way.",
            "Badly drawn, or badly dressed?",
          ],
          correctIndex: 0,
          hint: "Dürüstlüğün değerini göster.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["Find", "your", "question", "is", "story", "asking", "the"],
          answer: ["Find", "the", "question", "your", "story", "is", "asking"],
          hint: "Türkçesi: Hikâyenin sorduğu soruyu bul.",
        },
        {
          id: "t3-q2",
          words: ["true", "the", "but", "It", "point", "beside", "was"],
          answer: ["It", "was", "true", "but", "beside", "the", "point"],
          hint: "Türkçesi: Doğruydu ama konu dışıydı.",
        },
        {
          id: "t3-q3",
          words: ["keep", "all", "unopened", "We", "something"],
          answer: ["We", "all", "keep", "something", "unopened"],
          hint: "Türkçesi: Hepimiz bir şeyi açmadan saklarız.",
        },
      ],
    },
  },
  {
    id: "c2-writing-translating-a-poem",
    level: "C2",
    title: "Şiir çevirmek",
    titleEn: "Translating a poem",
    summary: "Learn how to choose your losses when translating verse.",
    summaryTr: "Şiirde neyi feda edeceğine bilerek karar vermeyi öğren.",
    glossary: {
      burning: "yanmak",
      echo: "yankı",
      hungry: "aç",
      image: "imge",
      interest: "faiz",
      lamp: "lamba",
      lit: "yanık",
      option: "seçenek",
      poem: "şiir",
      rhyme: "uyak",
      stole: "çalmak",
      theft: "hırsızlık",
    },
    model: {
      contactName: "Poet-translator Zeynep",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "15:36",
          text: "I can keep the rhyme or the image, not both. Every option feels like theft.",
          textTr:
            "Uyağı ya da imgeyi koruyabiliyorum, ikisini birden değil. Her seçenek hırsızlık gibi.",
        },
        {
          id: "m2",
          sender: "me",
          time: "15:38",
          text: "Which one would the poem die without?",
          textTr: "Şiir hangisi olmadan ölür?",
        },
        {
          id: "m3",
          sender: "them",
          time: "15:40",
          text: "The image, I think. A lamp left burning in a house already sold.",
          textTr:
            "İmge sanırım. Çoktan satılmış bir evde yanık bırakılmış bir lamba.",
        },
        {
          id: "m4",
          sender: "me",
          time: "15:42",
          text: "Then let the rhyme go, but don't let the ear go hungry. Try an echo inside the line.",
          textTr:
            "O hâlde uyaktan vazgeç ama kulağı aç bırakma. Dize içinde bir yankı dene.",
        },
        {
          id: "m5",
          sender: "them",
          time: "15:43",
          text: "'A lamp still lit in a house let go.' Oh. The l's are doing something.",
          textTr:
            "'A lamp still lit in a house let go.' Ah. L'ler bir şey yapıyor.",
        },
        {
          id: "m6",
          sender: "me",
          time: "15:44",
          text: "They're paying back what you stole, with interest.",
          textTr: "Çaldığını faiziyle geri ödüyorlar.",
        },
      ],
    },
    practice: {
      categorize: {
        id: "categorize-1",
        instruction: "Put the phrases in the correct groups.",
        instructionTr: "İfadeleri doğru gruplara yerleştir.",
        groups: [
          {
            id: "g1",
            title: "Kept",
            titleTr: "Korunan",
          },
          {
            id: "g2",
            title: "Given up",
            titleTr: "Vazgeçilen",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "the sense of departure",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "the exact metre",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "the end rhymes",
            groupIndex: 1,
          },
          {
            id: "p4",
            text: "the lamp left burning",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "a music of repeated sounds",
            groupIndex: 0,
          },
          {
            id: "p6",
            text: "the original word order",
            groupIndex: 1,
          },
        ],
        hint: "Dizeye bak: Hangi ögeler yeni çeviride hâlâ duruyor?",
      },
      tips: [
        {
          en: "Decide what the poem cannot live without.",
          tr: "Şiirin onsuz yaşayamayacağı şeye karar ver.",
        },
        {
          en: "Compensate for each loss elsewhere.",
          tr: "Her kaybı başka bir yerde telafi et.",
        },
        {
          en: "Read the translation without the original beside it.",
          tr: "Çeviriyi, yanında aslı olmadan oku.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What replaces the lost rhyme?",
          options: [
            "a longer final stanza",
            "an explanatory footnote",
            "repeated consonants within the line",
          ],
          correctIndex: 2,
          hint: "L seslerine dikkat et.",
        },
        {
          id: "t1-q2",
          prompt: "What does 'with interest' play on?",
          options: [
            "a bank robbery that went wrong",
            "repaying a debt, and being engaging",
            "the reader's lack of curiosity",
          ],
          correctIndex: 1,
          hint: "Sözcüğün iki anlamını düşün.",
        },
        {
          id: "t1-q3",
          prompt: "Why read it without the original?",
          options: [
            "to finish the work more quickly",
            "to hide mistakes from the author",
            "to hear whether it lives alone",
          ],
          correctIndex: 2,
          hint: "Çevirinin kendi başına şiir olması.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "I can't keep both.",
          options: [
            "Both is a word for two.",
            "Keep one and post the other.",
            "Then choose your loss, and choose it knowingly.",
          ],
          correctIndex: 2,
          hint: "Bilinçli seçimi öner.",
        },
        {
          id: "t2-q2",
          prompt: "Won't readers miss the rhyme?",
          options: [
            "Not if the line still sings to them.",
            "Rhyme and reason are out of stock.",
            "They missed it by a minute.",
          ],
          correctIndex: 0,
          hint: "Telafiyi vurgula.",
        },
        {
          id: "t2-q3",
          prompt: "Is it still the same poem?",
          options: [
            "The same lamp, in another house.",
            "The poem denies everything.",
            "Same time next week, then.",
          ],
          correctIndex: 0,
          hint: "İmgeyle cevap ver.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["Decide", "cannot", "the", "what", "live", "poem", "without"],
          answer: [
            "Decide",
            "what",
            "the",
            "poem",
            "cannot",
            "live",
            "without",
          ],
          hint: "Türkçesi: Şiirin onsuz yaşayamayacağı şeye karar ver.",
        },
        {
          id: "t3-q2",
          words: ["burning", "in", "an", "A", "house", "is", "empty", "lamp"],
          answer: ["A", "lamp", "is", "burning", "in", "an", "empty", "house"],
          hint: "Türkçesi: Boş bir evde bir lamba yanıyor.",
        },
        {
          id: "t3-q3",
          words: ["for", "somewhere", "every", "loss", "else", "Compensate"],
          answer: ["Compensate", "for", "every", "loss", "somewhere", "else"],
          hint: "Türkçesi: Her kaybı başka bir yerde telafi et.",
        },
      ],
    },
  },
  {
    id: "c2-writing-taking-euphemisms-apart",
    level: "C2",
    title: "Örtmeceyi sökmek",
    titleEn: "Taking euphemisms apart",
    summary: "Learn how to expose what official language conceals.",
    summaryTr: "Kurumsal örtmecelerin neyi gizlediğini göstermeyi öğren.",
    glossary: {
      argument: "sav",
      disadvantage: "kusur",
      dismissed: "işten çıkarmak",
      exercise: "çalışma",
      impacted: "etkilemek",
      intelligible: "anlaşılır",
      notice: "dikkat etmek",
      redundant: "işten çıkarılmış",
      rightsizing: "uygun boyutlandırma",
      roles: "pozisyon",
      slips: "araya sokmak",
      verdict: "hüküm",
    },
    model: {
      contactName: "Language Columnist Bram",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "14:41",
          text: "'Following a rightsizing exercise, 400 roles were impacted.' Your verdict?",
          textTr:
            "'400 pozisyon, bir uygun boyutlandırma çalışmasının ardından etkilendi.' Hükmün?",
        },
        {
          id: "m2",
          sender: "me",
          time: "14:43",
          text: "Notice that nobody did anything, and that it happened to 'roles'.",
          textTr:
            "Dikkat et: Kimse bir şey yapmamış ve olan 'pozisyonlara' olmuş.",
        },
        {
          id: "m3",
          sender: "them",
          time: "14:45",
          text: "As though the chairs had been made redundant.",
          textTr: "Sanki işten çıkarılan sandalyelermiş gibi.",
        },
        {
          id: "m4",
          sender: "me",
          time: "14:46",
          text: "And 'rightsizing' slips in the argument: the size was wrong, so the cut must be right.",
          textTr:
            "Üstelik 'rightsizing' savı araya sıkıştırıyor: Boyut yanlıştı, öyleyse kesinti doğru olmalı.",
        },
        {
          id: "m5",
          sender: "them",
          time: "14:47",
          text: "How would you have put it?",
          textTr: "Sen nasıl yazardın?",
        },
        {
          id: "m6",
          sender: "me",
          time: "14:49",
          text: "'We dismissed 400 people.' It has the disadvantage of being intelligible.",
          textTr:
            "'400 kişiyi işten çıkardık.' Anlaşılır olmak gibi bir kusuru var.",
        },
      ],
    },
    practice: {
      categorize: {
        id: "categorize-1",
        instruction: "Put the phrases in the correct groups.",
        instructionTr: "İfadeleri doğru gruplara yerleştir.",
        groups: [
          {
            id: "g1",
            title: "Euphemism",
            titleTr: "Örtmece",
          },
          {
            id: "g2",
            title: "Plain speech",
            titleTr: "Açık söz",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "a rightsizing exercise",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "we cut jobs to save money",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "roles were impacted",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "collateral damage",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "civilians were killed",
            groupIndex: 1,
          },
          {
            id: "p6",
            text: "we dismissed 400 people",
            groupIndex: 1,
          },
        ],
        hint: "Örtmecelerde yapan veya zarar gören kişi kaybolur.",
      },
      tips: [
        {
          en: "Ask who did what to whom.",
          tr: "Kimin kime ne yaptığını sor.",
        },
        {
          en: "Look for arguments hidden inside nouns.",
          tr: "İsimlerin içine gizlenmiş savları ara.",
        },
        {
          en: "Spare ordinary kindness; not every softening is a lie.",
          tr: "Sıradan nezaketi esirge, her yumuşatma yalan değildir.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What does the passive conceal here?",
          options: [
            "how many people were employed",
            "when the roles were created",
            "that somebody took the decision",
          ],
          correctIndex: 2,
          hint: "Kimin yaptığı sorusunu sor.",
        },
        {
          id: "t1-q2",
          prompt: "How is 'rightsizing' an argument in disguise?",
          options: [
            "It gives detailed financial evidence.",
            "It assumes the conclusion is correct.",
            "It openly invites disagreement.",
          ],
          correctIndex: 1,
          hint: "'Right' sözcüğüne bak.",
        },
        {
          id: "t1-q3",
          prompt:
            "What is ironic about 'the disadvantage of being intelligible'?",
          options: [
            "Clarity is a virtue, not a flaw.",
            "The sentence is hard to understand.",
            "The company prefers short words.",
          ],
          correctIndex: 0,
          hint: "Açıklık neden kusur olsun?",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "'Roles were impacted.' Meaning what?",
          options: [
            "The impact was heard in Kent.",
            "People lost their jobs.",
            "A role fell on someone's foot.",
          ],
          correctIndex: 1,
          hint: "Açık karşılığını ver.",
        },
        {
          id: "t2-q2",
          prompt: "Isn't 'passed away' just as bad?",
          options: [
            "It passed away very quickly.",
            "Bad is worse than good.",
            "No, that's tact; nobody is misled by it.",
          ],
          correctIndex: 2,
          hint: "Nezaketle gizlemeyi ayır.",
        },
        {
          id: "t2-q3",
          prompt: "Who took the decision?",
          options: [
            "The sentence is built so you won't ask.",
            "Somebody with small handwriting.",
            "They took it to the cleaner's.",
          ],
          correctIndex: 0,
          hint: "Cümlenin işlevini göster.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["Ask", "to", "did", "what", "whom", "who"],
          answer: ["Ask", "who", "did", "what", "to", "whom"],
          hint: "Türkçesi: Kimin kime ne yaptığını sor.",
        },
        {
          id: "t3-q2",
          words: ["in", "sentence", "this", "Nobody", "responsible", "is"],
          answer: ["Nobody", "is", "responsible", "in", "this", "sentence"],
          hint: "Türkçesi: Bu cümlede kimse sorumlu değil.",
        },
        {
          id: "t3-q3",
          words: ["Not", "every", "softening", "a", "is", "lie"],
          answer: ["Not", "every", "softening", "is", "a", "lie"],
          hint: "Türkçesi: Her yumuşatma yalan değildir.",
        },
      ],
    },
  },
  {
    id: "c2-writing-editing-without-flattening",
    level: "C2",
    title: "Sesi koruyan düzelti",
    titleEn: "Editing without flattening",
    summary: "Learn how to edit a text and keep its voice.",
    summaryTr: "Yazarın sesini silmeden metin düzeltmeyi öğren.",
    glossary: {
      comma: "virgül",
      corrected: "düzeltmek",
      ditch: "hendek",
      error: "hata",
      flawless: "kusursuz",
      grandmother: "büyükanne",
      hard: "sert",
      missing: "eksik olmak",
      nan: "nine",
      ought: "-meli",
      reader: "okur",
      wrong: "yanlış",
    },
    model: {
      contactName: "Copy Chief Dolores",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "10:18",
          text: "You've 'corrected' forty things in her piece. It's flawless now, and quite dead.",
          textTr:
            "Yazısında kırk şeyi 'düzeltmişsin'. Şimdi kusursuz ve epey cansız.",
        },
        {
          id: "m2",
          sender: "me",
          time: "10:19",
          text: "She'd written 'my nan were a hard woman'.",
          textTr: "'My nan were a hard woman' yazmıştı.",
        },
        {
          id: "m3",
          sender: "them",
          time: "10:20",
          text: "And you made it 'was'. Whose grandmother is it now?",
          textTr: "Sen de onu 'was' yapmışsın. Şimdi kimin büyükannesi oldu?",
        },
        {
          id: "m4",
          sender: "me",
          time: "10:22",
          text: "Nobody's. I heard an error where I ought to have heard Yorkshire.",
          textTr: "Hiç kimsenin. Yorkshire'ı duymam gereken yerde hata duydum.",
        },
        {
          id: "m5",
          sender: "them",
          time: "10:24",
          text: "So which of the forty will you keep?",
          textTr: "Peki kırkından hangilerini tutacaksın?",
        },
        {
          id: "m6",
          sender: "me",
          time: "10:25",
          text: "Three: a wrong date, a missing word, and a comma that sends the reader into a ditch.",
          textTr:
            "Üçünü: yanlış bir tarih, eksik bir sözcük ve okuru hendeğe yuvarlayan bir virgül.",
        },
      ],
    },
    practice: {
      categorize: {
        id: "categorize-1",
        instruction: "Put the phrases in the correct groups.",
        instructionTr: "İfadeleri doğru gruplara yerleştir.",
        groups: [
          {
            id: "g1",
            title: "Correct it",
            titleTr: "Düzelt",
          },
          {
            id: "g2",
            title: "Leave it alone",
            titleTr: "Dokunma",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "an odd but vivid verb",
            groupIndex: 1,
          },
          {
            id: "p2",
            text: "a wrong date",
            groupIndex: 0,
          },
          {
            id: "p3",
            text: "a comma that misleads",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "my nan were a hard woman",
            groupIndex: 1,
          },
          {
            id: "p5",
            text: "a fragment used for rhythm",
            groupIndex: 1,
          },
          {
            id: "p6",
            text: "a missing word",
            groupIndex: 0,
          },
        ],
        hint: "Dokunulmayacaklar yazarın bilinçli sesini taşır.",
      },
      tips: [
        {
          en: "Query before you change.",
          tr: "Değiştirmeden önce sor.",
        },
        {
          en: "Separate error from dialect and style.",
          tr: "Hatayı ağızdan ve üsluptan ayır.",
        },
        {
          en: "Read it aloud in the author's voice, not yours.",
          tr: "Kendi sesinle değil, yazarın sesiyle oku.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What went wrong with the editing?",
          options: [
            "It introduced a regional accent.",
            "It overlooked several wrong dates.",
            "It replaced a voice with a rulebook.",
          ],
          correctIndex: 2,
          hint: "Kusursuz ama cansız.",
        },
        {
          id: "t1-q2",
          prompt:
            "What does the question 'Whose grandmother is it now?' imply?",
          options: [
            "The change erased the author.",
            "The facts need to be checked.",
            "The family has complained.",
          ],
          correctIndex: 0,
          hint: "Sesin sahibini düşün.",
        },
        {
          id: "t1-q3",
          prompt: "Why keep the comma correction?",
          options: [
            "The comma was a dialect form.",
            "The comma misled the reader.",
            "Commas are always wrong.",
          ],
          correctIndex: 1,
          hint: "Anlamı bozan bir hataydı.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "It's flawless now.",
          options: [
            "Yes, and that's rather what worries me.",
            "Floors should be swept daily.",
            "Now is as good a time as any.",
          ],
          correctIndex: 0,
          hint: "Kaybı fark et.",
        },
        {
          id: "t2-q2",
          prompt: "Should 'were' become 'was'?",
          options: [
            "Not here; that's how the family speaks.",
            "It were, it was, it will be.",
            "Only at the full moon.",
          ],
          correctIndex: 0,
          hint: "Ağzı koru.",
        },
        {
          id: "t2-q3",
          prompt: "How do I know if it's an error?",
          options: [
            "Ask her before you touch it.",
            "Errors tend to be taller.",
            "Toss it and see if it lands.",
          ],
          correctIndex: 0,
          hint: "İpucu 1'i uygula.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["the", "dialect", "Separate", "error", "the", "from"],
          answer: ["Separate", "the", "error", "from", "the", "dialect"],
          hint: "Türkçesi: Hatayı ağızdan ayır.",
        },
        {
          id: "t3-q2",
          words: [
            "Ask",
            "you",
            "anything",
            "change",
            "the",
            "before",
            "author",
          ],
          answer: [
            "Ask",
            "the",
            "author",
            "before",
            "you",
            "change",
            "anything",
          ],
          hint: "Türkçesi: Bir şeyi değiştirmeden önce yazara sor.",
        },
        {
          id: "t3-q3",
          words: ["is", "and", "text", "dead", "flawless", "quite", "The"],
          answer: ["The", "text", "is", "flawless", "and", "quite", "dead"],
          hint: "Türkçesi: Metin kusursuz ve epey cansız.",
        },
      ],
    },
  },
  {
    id: "c2-writing-the-rhythm-of-a-sentence",
    level: "C2",
    title: "Cümlenin ritmi",
    titleEn: "The rhythm of a sentence",
    summary: "Learn how to make sentence length mean something.",
    summaryTr: "Uzun ve kısa cümleleri anlam için dizmeyi öğren.",
    glossary: {
      arrives: "gelmek",
      cloth: "bez",
      consistency: "tutarlılık",
      evenly: "eşit biçimde",
      hens: "tavuk",
      lane: "yol",
      ordinary: "sıradan",
      plumbing: "tesisat",
      step: "eşik",
      swept: "süpürmek",
      virtue: "erdem",
      wrung: "sıkmak",
    },
    model: {
      contactName: "Prose Teacher Hugh",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "15:14",
          text: "Every sentence here has about fifteen words. It's like being rained on evenly.",
          textTr:
            "Buradaki her cümle on beş sözcük civarında. Eşit şiddette yağan yağmur gibi.",
        },
        {
          id: "m2",
          sender: "me",
          time: "15:15",
          text: "I thought consistency was a virtue.",
          textTr: "Tutarlılığın erdem olduğunu sanıyordum.",
        },
        {
          id: "m3",
          sender: "them",
          time: "15:16",
          text: "In plumbing. Take the moment the letter arrives.",
          textTr: "Tesisatta öyle. Mektubun geldiği anı al.",
        },
        {
          id: "m4",
          sender: "me",
          time: "15:17",
          text: "She swept the step, fed the hens, wrung out the cloth, looked up at the lane. He was there.",
          textTr:
            "Eşiği süpürdü, tavukları yemledi, bezi sıktı, başını kaldırıp yola baktı. Oradaydı.",
        },
        {
          id: "m5",
          sender: "them",
          time: "15:18",
          text: "Why three words at the end?",
          textTr: "Sonda neden üç sözcük?",
        },
        {
          id: "m6",
          sender: "me",
          time: "15:20",
          text: "Because the long sentence was her whole ordinary life, and it had just stopped.",
          textTr:
            "Çünkü uzun cümle onun bütün sıradan hayatıydı ve o hayat az önce durdu.",
        },
      ],
    },
    practice: {
      categorize: {
        id: "categorize-1",
        instruction: "Put the phrases in the correct groups.",
        instructionTr: "İfadeleri doğru gruplara yerleştir.",
        groups: [
          {
            id: "g1",
            title: "Long sentence for",
            titleTr: "Uzun cümle",
          },
          {
            id: "g2",
            title: "Short sentence for",
            titleTr: "Kısa cümle",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "a door closing",
            groupIndex: 1,
          },
          {
            id: "p2",
            text: "a mind that can't rest",
            groupIndex: 0,
          },
          {
            id: "p3",
            text: "a final verdict",
            groupIndex: 1,
          },
          {
            id: "p4",
            text: "an unbroken routine",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "a slow, crowded procession",
            groupIndex: 0,
          },
          {
            id: "p6",
            text: "a sudden arrival",
            groupIndex: 1,
          },
        ],
        hint: "Kısa cümle ani ve kesin anlara uygundur.",
      },
      tips: [
        {
          en: "Let the length imitate the event.",
          tr: "Uzunluğun olayı taklit etmesini sağla.",
        },
        {
          en: "Save your shortest sentence for the turn.",
          tr: "En kısa cümleyi dönüm noktasına sakla.",
        },
        {
          en: "Mark the stresses as you read aloud.",
          tr: "Sesli okurken vurguları işaretle.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What does the 'even rain' image criticise?",
          options: [
            "an excess of weather",
            "monotony of length",
            "too much emotion",
          ],
          correctIndex: 1,
          hint: "Her cümlenin aynı uzunlukta olması.",
        },
        {
          id: "t1-q2",
          prompt: "Why does 'He was there' land so hard?",
          options: [
            "It contains an unusual verb.",
            "It breaks a long, busy sentence.",
            "It explains who he is.",
          ],
          correctIndex: 1,
          hint: "Öncesindeki cümleyle karşıtlığa bak.",
        },
        {
          id: "t1-q3",
          prompt: "What is the joke in 'In plumbing'?",
          options: [
            "Consistency suits pipes, not prose.",
            "The house has a leaking tap.",
            "Plumbers write excellent letters.",
          ],
          correctIndex: 0,
          hint: "Tutarlılığın nerede erdem olduğu.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "Isn't consistency a virtue?",
          options: [
            "Of a decent custard, certainly.",
            "Virtue is its own reward, they say.",
            "Not when the story has just changed.",
          ],
          correctIndex: 2,
          hint: "Anlama göre değişimi savun.",
        },
        {
          id: "t2-q2",
          prompt: "Where should the short sentence go?",
          options: [
            "Exactly where her life turns.",
            "Behind the longer one, for shelter.",
            "It's short, so anywhere.",
          ],
          correctIndex: 0,
          hint: "Dönüm noktasını belirt.",
        },
        {
          id: "t2-q3",
          prompt: "Can a sentence run for a page?",
          options: [
            "If the mind it follows can't stop.",
            "A page is roughly A4.",
            "Only in good running shoes.",
          ],
          correctIndex: 0,
          hint: "İşleve göre gerekçelendir.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["the", "the", "Let", "length", "imitate", "event"],
          answer: ["Let", "the", "length", "imitate", "the", "event"],
          hint: "Türkçesi: Uzunluğun olayı taklit etmesini sağla.",
        },
        {
          id: "t3-q2",
          words: ["her", "life", "The", "sentence", "ordinary", "was", "long"],
          answer: ["The", "long", "sentence", "was", "her", "ordinary", "life"],
          hint: "Türkçesi: Uzun cümle onun sıradan hayatıydı.",
        },
        {
          id: "t3-q3",
          words: ["the", "sentence", "shortest", "turn", "for", "Save", "the"],
          answer: ["Save", "the", "shortest", "sentence", "for", "the", "turn"],
          hint: "Türkçesi: En kısa cümleyi dönüm noktasına sakla.",
        },
      ],
    },
  },
  {
    id: "c2-writing-a-mock-heroic-for-a-cat",
    level: "C2",
    title: "Kediye kahramanlık destanı",
    titleEn: "A mock-heroic for a cat",
    summary: "Learn how to write mock-heroic comedy.",
    summaryTr: "Yüce üslubu küçük bir konuya uygulayarak mizah kurmayı öğren.",
    glossary: {
      brood: "kara kara düşünmek",
      cupboard: "dolap",
      curtain: "perde",
      epic: "destan",
      glorious: "görkemli",
      leapt: "sıçramak",
      merely: "yalnızca",
      mocked: "alay etmek",
      moth: "güve",
      retires: "çekilmek",
      silly: "saçma",
      snore: "horlamak",
      sofa: "kanepe",
      thrice: "üç kez",
      wink: "göz kırpmak",
    },
    model: {
      contactName: "Rhymester Ottoline",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "09:15",
          text: "I hear you've written an epic about Rocky and a moth.",
          textTr: "Rocky ile bir güve hakkında destan yazdığını duydum.",
        },
        {
          id: "m2",
          sender: "me",
          time: "09:17",
          text: "In which he loses. 'Thrice he leapt, and thrice the curtain mocked him.'",
          textTr:
            "Destanda kaybediyor. 'Üç kez sıçradı ve üç kez perde alay etti onunla.'",
        },
        {
          id: "m3",
          sender: "them",
          time: "09:19",
          text: "Glorious. What keeps it from being merely silly?",
          textTr: "Görkemli. Onu yalnızca saçma olmaktan ne kurtarıyor?",
        },
        {
          id: "m4",
          sender: "me",
          time: "09:20",
          text: "I never wink. The style believes every word, and the sofa does the rest.",
          textTr:
            "Hiç göz kırpmıyorum. Üslup her sözcüğe inanıyor, gerisini kanepe hallediyor.",
        },
        {
          id: "m5",
          sender: "them",
          time: "09:21",
          text: "And the ending?",
          textTr: "Ya sonu?",
        },
        {
          id: "m6",
          sender: "me",
          time: "09:22",
          text: "He retires to the airing cupboard 'to brood, and, in due course, to snore'.",
          textTr:
            "Çamaşır dolabına çekiliyor: 'kara kara düşünmek ve vakti gelince horlamak üzere'.",
        },
      ],
    },
    practice: {
      categorize: {
        id: "categorize-1",
        instruction: "Put the phrases in the correct groups.",
        instructionTr: "İfadeleri doğru gruplara yerleştir.",
        groups: [
          {
            id: "g1",
            title: "High style",
            titleTr: "Yüce üslup",
          },
          {
            id: "g2",
            title: "Low subject",
            titleTr: "Küçük konu",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "a cat snoring",
            groupIndex: 1,
          },
          {
            id: "p2",
            text: "the airing cupboard",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "Thrice he leapt.",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "O treacherous curtain!",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "a moth on the lampshade",
            groupIndex: 1,
          },
          {
            id: "p6",
            text: "to brood upon his wrongs",
            groupIndex: 0,
          },
        ],
        hint: "Yüce üslup destan dilidir, küçük konu gündelik ev hayatıdır.",
      },
      tips: [
        {
          en: "Keep a perfectly straight face.",
          tr: "Ciddiyetini hiç bozma.",
        },
        {
          en: "Let one plain word puncture the grandeur.",
          tr: "Tek bir yalın sözcük görkemi söndürsün.",
        },
        {
          en: "Imitate real epics: triads, appeals, omens.",
          tr: "Gerçek destanları taklit et: üçlemeler, seslenişler, alametler.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What creates the comedy?",
          options: [
            "the cruelty of the moth",
            "the gap between style and subject",
            "a series of spelling mistakes",
          ],
          correctIndex: 1,
          hint: "Yücelik ile küçüklük arasındaki mesafe.",
        },
        {
          id: "t1-q2",
          prompt: "What does 'I never wink' mean here?",
          options: [
            "The text never admits it's joking.",
            "The cat's eyes stay open.",
            "The author has poor eyesight.",
          ],
          correctIndex: 0,
          hint: "Ciddiyeti korumak.",
        },
        {
          id: "t1-q3",
          prompt: "Which word punctures the grandeur in the ending?",
          options: ["snore", "course", "brood"],
          correctIndex: 0,
          hint: "En gündelik ve en az soylu sözcüğü bul.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "What keeps it from being silly?",
          options: [
            "A small dose of flour.",
            "The moth signed an agreement.",
            "It takes the moth entirely seriously.",
          ],
          correctIndex: 2,
          hint: "Tekniği açıkla.",
        },
        {
          id: "t2-q2",
          prompt: "Does Rocky win?",
          options: [
            "He won a scarf in a raffle.",
            "Alas, the curtain prevails.",
            "Winning isn't on the menu.",
          ],
          correctIndex: 1,
          hint: "Destan diliyle cevap ver.",
        },
        {
          id: "t2-q3",
          prompt: "Shall I add 'just kidding'?",
          options: [
            "Add it to the shopping.",
            "Yes, the kid is just.",
            "Heavens, no; that would let the air out.",
          ],
          correctIndex: 2,
          hint: "Göz kırpmamayı savun.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["single", "word", "believes", "The", "every", "style"],
          answer: ["The", "style", "believes", "every", "single", "word"],
          hint: "Türkçesi: Üslup her bir sözcüğe inanıyor.",
        },
        {
          id: "t3-q2",
          words: ["perfectly", "straight", "face", "a", "Keep"],
          answer: ["Keep", "a", "perfectly", "straight", "face"],
          hint: "Türkçesi: Ciddiyetini hiç bozma.",
        },
        {
          id: "t3-q3",
          words: ["to", "moth", "The", "brave", "lost", "a", "cat"],
          answer: ["The", "brave", "cat", "lost", "to", "a", "moth"],
          hint: "Türkçesi: Cesur kedi bir güveye yenildi.",
        },
      ],
    },
  },
  {
    id: "c2-writing-interrogating-a-metaphor",
    level: "C2",
    title: "Metaforu sorgulamak",
    titleEn: "Interrogating a metaphor",
    summary: "Learn how to examine what a metaphor smuggles in.",
    summaryTr: "Bir metaforun hangi varsayımları taşıdığını göstermeyi öğren.",
    glossary: {
      barely: "neredeyse hiç",
      battle: "savaş",
      cancer: "kanser",
      conventional: "kalıplaşmış",
      fought: "savaşmak",
      imply: "ima etmek",
      innocent: "masum",
      metaphors: "metafor",
      noticed: "fark etmek",
      patient: "hasta",
      powerful: "güçlü",
      simply: "yalnızca",
    },
    model: {
      contactName: "Philosopher Edda",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "08:20",
          text: "Your essay says the patient 'lost her battle' with cancer.",
          textTr: "Denemende hastanın kanserle 'savaşını kaybettiği' yazıyor.",
        },
        {
          id: "m2",
          sender: "me",
          time: "08:21",
          text: "It's a conventional phrase. I barely noticed it.",
          textTr: "Kalıplaşmış bir ifade. Neredeyse fark etmedim bile.",
        },
        {
          id: "m3",
          sender: "them",
          time: "08:22",
          text: "That's when metaphors are at their most powerful. What does this one imply about her?",
          textTr:
            "Metaforların en güçlü olduğu an da budur. Bu, hasta hakkında ne ima ediyor?",
        },
        {
          id: "m4",
          sender: "me",
          time: "08:23",
          text: "That she might have won, had she fought harder. Good God.",
          textTr: "Daha sıkı savaşsa kazanabileceğini. Aman Tanrım.",
        },
        {
          id: "m5",
          sender: "them",
          time: "08:25",
          text: "Would another image be any more innocent?",
          textTr: "Başka bir imge daha masum olur muydu?",
        },
        {
          id: "m6",
          sender: "me",
          time: "08:27",
          text: "None is innocent, but some are kinder. I might simply write that she died in March.",
          textTr:
            "Hiçbiri masum değil ama bazıları daha nazik. Belki yalnızca mart ayında öldüğünü yazarım.",
        },
      ],
    },
    practice: {
      categorize: {
        id: "categorize-1",
        instruction: "Put the phrases in the correct groups.",
        instructionTr: "İfadeleri doğru gruplara yerleştir.",
        groups: [
          {
            id: "g1",
            title: "What the metaphor says",
            titleTr: "Metaforun söylediği",
          },
          {
            id: "g2",
            title: "What it smuggles in",
            titleTr: "Gizlice taşıdığı",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "losing is a kind of failure",
            groupIndex: 1,
          },
          {
            id: "p2",
            text: "rest is a sort of surrender",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "death is a defeat",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "she could have tried harder",
            groupIndex: 1,
          },
          {
            id: "p5",
            text: "the patient is a soldier",
            groupIndex: 0,
          },
          {
            id: "p6",
            text: "illness is a battle",
            groupIndex: 0,
          },
        ],
        hint: "Gizlice taşınanlar açıkça söylense kabul etmeyeceğimiz yargılardır.",
      },
      tips: [
        {
          en: "Take the metaphor literally and see what follows.",
          tr: "Metaforu düz anlamıyla al ve sonuçlarına bak.",
        },
        {
          en: "Ask whom the image blames.",
          tr: "İmgenin kimi suçladığını sor.",
        },
        {
          en: "Remember that the plain statement is available.",
          tr: "Yalın ifadenin hep elinin altında olduğunu unutma.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "When are metaphors most powerful?",
          options: [
            "when they are freshly invented",
            "when they appear in poems",
            "when we no longer notice them",
          ],
          correctIndex: 2,
          hint: "Farkına varılmayan kalıpları düşün.",
        },
        {
          id: "t1-q2",
          prompt: "What does the battle image do to the patient?",
          options: [
            "It praises her doctors.",
            "It hints that she is to blame.",
            "It shortens her illness.",
          ],
          correctIndex: 1,
          hint: "Daha sıkı savaşsa imasına bak.",
        },
        {
          id: "t1-q3",
          prompt: "Why might 'she died in March' be the better choice?",
          options: [
            "It is the most poetic option.",
            "It carries no hidden judgement.",
            "It avoids mentioning death.",
          ],
          correctIndex: 1,
          hint: "Yalınlığın erdemi.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "It's only a figure of speech.",
          options: [
            "Speech is silver, they say.",
            "I've always been good at figures.",
            "Then let's see what it's figuring.",
          ],
          correctIndex: 2,
          hint: "İmayı sorgulamayı öner.",
        },
        {
          id: "t2-q2",
          prompt: "What does the phrase imply?",
          options: [
            "That she didn't fight hard enough.",
            "It implies in the evenings.",
            "That the battle was in France.",
          ],
          correctIndex: 0,
          hint: "Gizli yargıyı açığa çıkar.",
        },
        {
          id: "t2-q3",
          prompt: "Is any metaphor innocent?",
          options: [
            "No, but we can choose the kinder ones.",
            "They all pleaded guilty.",
            "Innocent until published.",
          ],
          correctIndex: 0,
          hint: "Dengeli bir sonuç söyle.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["No", "metaphor", "is", "innocent", "entirely"],
          answer: ["No", "metaphor", "is", "entirely", "innocent"],
          hint: "Türkçesi: Hiçbir metafor bütünüyle masum değildir.",
        },
        {
          id: "t3-q2",
          words: ["Ask", "is", "the", "blaming", "whom", "image"],
          answer: ["Ask", "whom", "the", "image", "is", "blaming"],
          hint: "Türkçesi: İmgenin kimi suçladığını sor.",
        },
        {
          id: "t3-q3",
          words: ["longer", "notice", "the", "ones", "We", "old", "no"],
          answer: ["We", "no", "longer", "notice", "the", "old", "ones"],
          hint: "Türkçesi: Eskilerini artık fark etmiyoruz.",
        },
      ],
    },
  },
  {
    id: "c2-writing-the-ethics-of-memoir",
    level: "C2",
    title: "Anı yazmanın ahlakı",
    titleEn: "The ethics of memoir",
    summary: "Learn how to write fairly about people who can't reply.",
    summaryTr: "Gerçek insanları yazarken adil kalmayı öğren.",
    glossary: {
      accompany: "eşlik etmek",
      accurate: "doğru",
      bankruptcy: "iflas",
      chapter: "bölüm",
      explain: "açıklamak",
      explains: "açıklamak",
      frighten: "korkutmak",
      memoir: "anı kitabı",
      merely: "yalnızca",
      ought: "-meli",
      publisher: "yayıncı",
      scene: "sahne",
      unforgivable: "bağışlanamaz",
    },
    model: {
      contactName: "Memoirist Tobias",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "17:45",
          text: "My brother says that my memoir is accurate and unforgivable.",
          textTr:
            "Kardeşim anı kitabımın doğru ve bağışlanamaz olduğunu söylüyor.",
        },
        {
          id: "m2",
          sender: "me",
          time: "17:47",
          text: "Both can be true. Which page does he mean?",
          textTr: "İkisi de doğru olabilir. Hangi sayfayı kastediyor?",
        },
        {
          id: "m3",
          sender: "them",
          time: "17:49",
          text: "The one with his bankruptcy. It explains why I left home.",
          textTr:
            "İflasının geçtiği sayfayı. Evden neden ayrıldığımı açıklıyor.",
        },
        {
          id: "m4",
          sender: "me",
          time: "17:51",
          text: "Does it explain it, or merely accompany it?",
          textTr: "Açıklıyor mu, yoksa yalnızca eşlik mi ediyor?",
        },
        {
          id: "m5",
          sender: "them",
          time: "17:52",
          text: "I'd have to think. It did make a good scene.",
          textTr: "Düşünmem gerek. İyi bir sahne olmuştu doğrusu.",
        },
        {
          id: "m6",
          sender: "me",
          time: "17:53",
          text: "That sentence ought to frighten us both. Show him the chapter before the publisher sees it.",
          textTr:
            "Bu cümle ikimizi de korkutmalı. Bölümü yayıncıdan önce ona göster.",
        },
      ],
    },
    practice: {
      categorize: {
        id: "categorize-1",
        instruction: "Put the phrases in the correct groups.",
        instructionTr: "İfadeleri doğru gruplara yerleştir.",
        groups: [
          {
            id: "g1",
            title: "Reasons to include",
            titleTr: "Yazma gerekçeleri",
          },
          {
            id: "g2",
            title: "Reasons to cut",
            titleTr: "Çıkarma gerekçeleri",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "He has agreed to it.",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "It settles an old score.",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "It shows my own guilt.",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "The story fails without it.",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "It exposes a child.",
            groupIndex: 1,
          },
          {
            id: "p6",
            text: "It merely makes a good scene.",
            groupIndex: 1,
          },
        ],
        hint: "Çıkarma gerekçeleri başkasına zarar veren veya gösteriş için olanlardır.",
      },
      tips: [
        {
          en: "Ask whether the story needs the secret.",
          tr: "Hikâyenin o sırra gerçekten ihtiyaç duyup duymadığını sor.",
        },
        {
          en: "Expose yourself before you expose others.",
          tr: "Başkalarından önce kendini açığa çıkar.",
        },
        {
          en: "Admit where memory is uncertain.",
          tr: "Belleğin emin olmadığı yerleri kabul et.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What tension does 'accurate and unforgivable' name?",
          options: [
            "Truth can still be a betrayal.",
            "The brother has misread the book.",
            "Accurate books sell badly.",
          ],
          correctIndex: 0,
          hint: "Doğruluk ile sadakat arasındaki gerilim.",
        },
        {
          id: "t1-q2",
          prompt: "Why should 'a good scene' frighten them?",
          options: [
            "It means the book is too short.",
            "It values effect over a person.",
            "It suggests the scene was invented.",
          ],
          correctIndex: 1,
          hint: "Yazarın önceliğini sorgula.",
        },
        {
          id: "t1-q3",
          prompt: "What does 'settle an old score' mean?",
          options: [
            "pay for a concert",
            "finish a football match",
            "take revenge",
          ],
          correctIndex: 2,
          hint: "Eski bir hesabı kapatmak.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "Everything in it is true.",
          options: [
            "Everything is a lot to carry.",
            "That answers the lawyer, not your brother.",
            "Then it must be a cookbook.",
          ],
          correctIndex: 1,
          hint: "Doğruluğun yetmediğini belirt.",
        },
        {
          id: "t2-q2",
          prompt: "Must I ask his permission?",
          options: [
            "Ask, and it shall be Tuesday.",
            "He's permitted to drive.",
            "Perhaps not, but you owe him a warning.",
          ],
          correctIndex: 2,
          hint: "Ahlaki yükümlülüğü ayır.",
        },
        {
          id: "t2-q3",
          prompt: "What if we remember it differently?",
          options: [
            "Different from or different to?",
            "Then put both versions on the page.",
            "I'll remember it for you.",
          ],
          correctIndex: 1,
          hint: "Belleğin belirsizliğini kabul et.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["before", "yourself", "others", "you", "expose", "Expose"],
          answer: ["Expose", "yourself", "before", "you", "expose", "others"],
          hint: "Türkçesi: Başkalarından önce kendini açığa çıkar.",
        },
        {
          id: "t3-q2",
          words: [
            "publisher",
            "him",
            "Show",
            "the",
            "the",
            "before",
            "chapter",
          ],
          answer: [
            "Show",
            "him",
            "the",
            "chapter",
            "before",
            "the",
            "publisher",
          ],
          hint: "Türkçesi: Bölümü yayıncıdan önce ona göster.",
        },
        {
          id: "t3-q3",
          words: ["a", "can", "betrayal", "Truth", "still", "be"],
          answer: ["Truth", "can", "still", "be", "a", "betrayal"],
          hint: "Türkçesi: Gerçek yine de bir ihanet olabilir.",
        },
      ],
    },
  },
  {
    id: "c2-writing-steelmanning-an-opponent",
    level: "C2",
    title: "Karşı tezi güçlendirmek",
    titleEn: "Steelmanning an opponent",
    summary: "Learn how to state the other side better than it does.",
    summaryTr: "Karşı görüşü sahibinden iyi ifade etmeyi öğren.",
    glossary: {
      argue: "savunmak",
      captivity: "esaret",
      cartoon: "karikatür",
      case: "gerekçe, sav",
      dismiss: "geçiştirmek",
      limp: "aksama",
      object: "karşı çıkmak",
      properly: "doğru düzgün",
      recognise: "tanımak",
      refuted: "çürütmek",
      species: "tür",
      survived: "sağ kalmak",
      wildness: "yaban",
      zoos: "hayvanat bahçesi",
    },
    model: {
      contactName: "Debate Philosopher Ngozi",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "15:25",
          text: "You dismiss the case for zoos in a line. Could a zookeeper recognise herself in it?",
          textTr:
            "Hayvanat bahçelerini savunan görüşü bir satırda geçiştirmişsin. Bir bakıcı orada kendini tanır mıydı?",
        },
        {
          id: "m2",
          sender: "me",
          time: "15:26",
          text: "She'd say I'd refuted a cartoon.",
          textTr: "Bir karikatürü çürüttüğümü söylerdi.",
        },
        {
          id: "m3",
          sender: "them",
          time: "15:28",
          text: "Then draw her properly.",
          textTr: "O hâlde onu doğru düzgün çiz.",
        },
        {
          id: "m4",
          sender: "me",
          time: "15:29",
          text: "She would argue that wildness no longer exists for some species, and that captivity is their last address.",
          textTr:
            "Bazı türler için artık yabanın var olmadığını, esaretin onların son adresi olduğunu savunurdu.",
        },
        {
          id: "m5",
          sender: "them",
          time: "15:30",
          text: "That gave me pause. Has your own view survived it?",
          textTr: "Bu beni duraksattı. Senin görüşün bundan sağ çıktı mı?",
        },
        {
          id: "m6",
          sender: "me",
          time: "15:32",
          text: "With a limp. I now object to most zoos, rather than to zoos.",
          textTr:
            "Aksayarak. Artık hayvanat bahçelerine değil, çoğuna karşıyım.",
        },
      ],
    },
    practice: {
      categorize: {
        id: "categorize-1",
        instruction: "Put the phrases in the correct groups.",
        instructionTr: "İfadeleri doğru gruplara yerleştir.",
        groups: [
          {
            id: "g1",
            title: "A fair portrait",
            titleTr: "Adil bir portre",
          },
          {
            id: "g2",
            title: "A cartoon",
            titleTr: "Karikatür",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "zoos are just prisons",
            groupIndex: 1,
          },
          {
            id: "p2",
            text: "wildness may no longer exist",
            groupIndex: 0,
          },
          {
            id: "p3",
            text: "only money matters to them",
            groupIndex: 1,
          },
          {
            id: "p4",
            text: "she knows each animal by name",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "captivity is their last address",
            groupIndex: 0,
          },
          {
            id: "p6",
            text: "keepers don't care",
            groupIndex: 1,
          },
        ],
        hint: "Karikatür karşı görüşü basitleştirir ve küçümser.",
      },
      tips: [
        {
          en: "State the view so well that its owner would thank you.",
          tr: "Görüşü sahibi teşekkür edecek kadar iyi ifade et.",
        },
        {
          en: "Concede what you can't answer.",
          tr: "Cevaplayamadığını kabul et.",
        },
        {
          en: "Let your thesis change shape under pressure.",
          tr: "Tezinin baskı altında biçim değiştirmesine izin ver.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What is a 'cartoon' of an argument?",
          options: [
            "a joke that both sides enjoy",
            "a version too weak to be worth refuting",
            "an illustrated scientific essay",
          ],
          correctIndex: 1,
          hint: "Kolayca çürütülen bir kopya.",
        },
        {
          id: "t1-q2",
          prompt: "What does 'with a limp' admit?",
          options: [
            "The thesis survived, but altered.",
            "The argument collapsed entirely.",
            "The writer has hurt his leg.",
          ],
          correctIndex: 0,
          hint: "Sağ kalan ama değişen görüş.",
        },
        {
          id: "t1-q3",
          prompt: "How did the thesis change?",
          options: [
            "It turned into its opposite.",
            "It became narrower and stronger.",
            "It lost all connection with zoos.",
          ],
          correctIndex: 1,
          hint: "Zoos yerine most zoos denmesine bak.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "Zoos are just prisons.",
          options: [
            "Prisons rarely sell ice cream.",
            "Then who holds the keys?",
            "Would a zookeeper accept that description?",
          ],
          correctIndex: 2,
          hint: "Karikatürü sorgula.",
        },
        {
          id: "t2-q2",
          prompt: "Has your view survived?",
          options: [
            "A smaller version of it has.",
            "It was last seen heading north.",
            "My view is of a car park.",
          ],
          correctIndex: 0,
          hint: "Değişimi dürüstçe belirt.",
        },
        {
          id: "t2-q3",
          prompt: "Why help the other side?",
          options: [
            "I like to sit in the middle.",
            "Because beating a weak version proves nothing.",
            "They asked for a cup of sugar.",
          ],
          correctIndex: 1,
          hint: "Yöntemi gerekçelendir.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["what", "cannot", "Concede", "you", "answer"],
          answer: ["Concede", "what", "you", "cannot", "answer"],
          hint: "Türkçesi: Cevaplayamadığını kabul et.",
        },
        {
          id: "t3-q2",
          words: ["mere", "cartoon", "You", "a", "have", "refuted"],
          answer: ["You", "have", "refuted", "a", "mere", "cartoon"],
          hint: "Türkçesi: Yalnızca bir karikatürü çürüttün.",
        },
        {
          id: "t3-q3",
          words: ["a", "limp", "survived", "with", "thesis", "My"],
          answer: ["My", "thesis", "survived", "with", "a", "limp"],
          hint: "Türkçesi: Tezim aksayarak sağ kaldı.",
        },
      ],
    },
  },
  {
    id: "c2-writing-writing-for-a-gallery-wall",
    level: "C2",
    title: "Sergi metni",
    titleEn: "Writing for a gallery wall",
    summary: "Learn how to write a label that sends eyes back to the art.",
    summaryTr:
      "Esere baktıran, onun yerine geçmeyen duvar metni yazmayı öğren.",
    glossary: {
      face: "yüz",
      half: "yarı",
      heel: "topuk",
      interrogates: "sorgulamak",
      labels: "etiket",
      leaving: "gitmek",
      light: "ışık",
      liminality: "eşiktelik",
      paintings: "tablo",
      spend: "harcamak",
      theory: "kuram",
      visitors: "ziyaretçi",
    },
    model: {
      contactName: "Curator Ilse",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "09:02",
          text: "Visitors spend forty seconds on our labels and eight on the paintings.",
          textTr:
            "Ziyaretçiler etiketlere kırk saniye, tablolara sekiz saniye ayırıyor.",
        },
        {
          id: "m2",
          sender: "me",
          time: "09:04",
          text: "Then the labels are too good, or nowhere near good enough.",
          textTr: "O zaman etiketler ya fazla iyi ya da hiç yeterli değil.",
        },
        {
          id: "m3",
          sender: "them",
          time: "09:06",
          text: "This one says the work 'interrogates liminality'.",
          textTr: "Buradakinde eserin 'eşikteliği sorguladığı' yazıyor.",
        },
        {
          id: "m4",
          sender: "me",
          time: "09:07",
          text: "It's a woman at a half-open door. Ask which way she's going.",
          textTr:
            "Aralık bir kapıda duran bir kadın bu. Hangi yöne gittiğini sor.",
        },
        {
          id: "m5",
          sender: "them",
          time: "09:08",
          text: "That's all? No theory?",
          textTr: "Hepsi bu mu? Kuram yok mu?",
        },
        {
          id: "m6",
          sender: "me",
          time: "09:09",
          text: "'The light falls on her heel, not on her face. Is she leaving?' Now they have to look up.",
          textTr:
            "'Işık yüzüne değil, topuğuna düşüyor. Gidiyor mu?' Artık başlarını kaldırmak zorundalar.",
        },
      ],
    },
    practice: {
      categorize: {
        id: "categorize-1",
        instruction: "Put the phrases in the correct groups.",
        instructionTr: "İfadeleri doğru gruplara yerleştir.",
        groups: [
          {
            id: "g1",
            title: "Sends you to the picture",
            titleTr: "Tabloya döndüren",
          },
          {
            id: "g2",
            title: "Keeps you at the label",
            titleTr: "Etikette tutan",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "a seminal work of the period",
            groupIndex: 1,
          },
          {
            id: "p2",
            text: "It interrogates liminality.",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "the artist's praxis",
            groupIndex: 1,
          },
          {
            id: "p4",
            text: "Look at her heel.",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "Count the shadows.",
            groupIndex: 0,
          },
          {
            id: "p6",
            text: "Is she leaving?",
            groupIndex: 0,
          },
        ],
        hint: "Döndüren metinler gözle görülür bir ayrıntıya işaret eder.",
      },
      tips: [
        {
          en: "Point to something visible.",
          tr: "Görünen bir şeye işaret et.",
        },
        {
          en: "Ask one question you can't answer yourself.",
          tr: "Kendinin de cevaplayamadığı tek bir soru sor.",
        },
        {
          en: "Stop before the visitor does.",
          tr: "Ziyaretçiden önce sen dur.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What do the forty seconds reveal?",
          options: [
            "The visitors read unusually slowly.",
            "The paintings are hung too high.",
            "The words compete with the paintings.",
          ],
          correctIndex: 2,
          hint: "Metin ile eser arasındaki dengeyi düşün.",
        },
        {
          id: "t1-q2",
          prompt: "Why mention the heel?",
          options: [
            "It is visible, and it raises a question.",
            "It is a famous medical detail.",
            "It proves who painted the work.",
          ],
          correctIndex: 0,
          hint: "Bakmayı ve merakı tetiklemesi.",
        },
        {
          id: "t1-q3",
          prompt: "What is wrong with 'interrogates liminality'?",
          options: [
            "It names an idea nobody can see.",
            "It gives away the ending.",
            "It is factually mistaken.",
          ],
          correctIndex: 0,
          hint: "Görünen bir şeye işaret etmiyor.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "No theory at all?",
          options: [
            "Let them look first; theory can wait.",
            "All theory is grey, like the wall.",
            "In theory, yes; in practice, lunch.",
          ],
          correctIndex: 0,
          hint: "Önceliği belirt.",
        },
        {
          id: "t2-q2",
          prompt: "What if they answer wrongly?",
          options: [
            "At least they'll have looked.",
            "The guard will correct them.",
            "Wrong answers cost a pound.",
          ],
          correctIndex: 0,
          hint: "Amacı hatırlat.",
        },
        {
          id: "t2-q3",
          prompt: "How long should a label be?",
          options: [
            "As long as the wall is wide.",
            "It's been long enough already.",
            "Shorter than a glance back at the picture.",
          ],
          correctIndex: 2,
          hint: "Kısalığı savun.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["on", "The", "falls", "light", "her", "heel"],
          answer: ["The", "light", "falls", "on", "her", "heel"],
          hint: "Türkçesi: Işık topuğuna düşüyor.",
        },
        {
          id: "t3-q2",
          words: ["see", "visitors", "that", "to", "Point", "can", "something"],
          answer: [
            "Point",
            "to",
            "something",
            "that",
            "visitors",
            "can",
            "see",
          ],
          hint: "Türkçesi: Ziyaretçilerin görebileceği bir şeye işaret et.",
        },
        {
          id: "t3-q3",
          words: [
            "cannot",
            "yourself",
            "question",
            "Ask",
            "you",
            "answer",
            "a",
          ],
          answer: [
            "Ask",
            "a",
            "question",
            "you",
            "cannot",
            "answer",
            "yourself",
          ],
          hint: "Türkçesi: Kendinin cevaplayamadığı bir soru sor.",
        },
      ],
    },
  },
  {
    id: "c2-writing-headlines-and-double-meanings",
    level: "C2",
    title: "Başlıkta çift anlam",
    titleEn: "Headlines and double meanings",
    summary: "Learn how to spot and exploit double meanings in headlines.",
    summaryTr: "Başlıktaki çift anlamı fark etmeyi ve kullanmayı öğren.",
    glossary: {
      accident: "kaza",
      accused: "suçlamak",
      assault: "saldırmak",
      assaulted: "saldırmak",
      baker: "fırıncı",
      battery: "darp, pil",
      charged: "suçlamak, şarj etmek",
      gift: "armağan",
      nearly: "az kalsın",
      precisely: "aynen",
      prison: "hapishane",
      pun: "kelime oyunu",
      retiring: "emekli olmak",
      rises: "kalkmak, kabarmak",
      warden: "müdür, gardiyan",
    },
    model: {
      contactName: "Night Editor Cormac",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "18:12",
          text: "We nearly ran 'Prison Warden Charged with Battery'.",
          textTr:
            "Az kalsın 'Prison Warden Charged with Battery' başlığını basıyorduk.",
        },
        {
          id: "m2",
          sender: "me",
          time: "18:14",
          text: "Assaulted someone, or plugged into the mains?",
          textTr: "Birine mi saldırmış, yoksa pille mi şarj edilmiş?",
        },
        {
          id: "m3",
          sender: "them",
          time: "18:15",
          text: "Precisely. The story involves a broken arm, so nobody was laughing.",
          textTr: "Aynen. Haberde kırık bir kol var, yani kimse gülmüyordu.",
        },
        {
          id: "m4",
          sender: "me",
          time: "18:17",
          text: "Then the pun is an accident and has to go. 'Prison Warden Accused of Assault'.",
          textTr:
            "O hâlde kelime oyunu kazadır ve gitmeli. 'Prison Warden Accused of Assault'.",
        },
        {
          id: "m5",
          sender: "them",
          time: "18:19",
          text: "And for the baker who's retiring after fifty years?",
          textTr: "Ya elli yıl sonra emekli olan fırıncı için?",
        },
        {
          id: "m6",
          sender: "me",
          time: "18:21",
          text: "'Baker Rises for the Last Time'. There the second meaning is a gift to him.",
          textTr:
            "'Baker Rises for the Last Time'. Orada ikinci anlam ona bir armağan.",
        },
      ],
    },
    practice: {
      categorize: {
        id: "categorize-1",
        instruction: "Put the phrases in the correct groups.",
        instructionTr: "İfadeleri doğru gruplara yerleştir.",
        groups: [
          {
            id: "g1",
            title: "Welcome wordplay",
            titleTr: "Yerinde kelime oyunu",
          },
          {
            id: "g2",
            title: "Unwelcome wordplay",
            titleTr: "Yersiz kelime oyunu",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "a village flower show",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "a violent assault",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "a child's illness",
            groupIndex: 1,
          },
          {
            id: "p4",
            text: "a lost tortoise found",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "a baker's retirement",
            groupIndex: 0,
          },
          {
            id: "p6",
            text: "a fatal accident",
            groupIndex: 1,
          },
        ],
        hint: "Acı içeren haberlerde kelime oyunu yersizdir.",
      },
      tips: [
        {
          en: "Read each headline as a hostile teenager would.",
          tr: "Her başlığı muzip bir ergen gibi oku.",
        },
        {
          en: "Let the mood of the story decide.",
          tr: "Kararı haberin havası versin.",
        },
        {
          en: "Never pay for a pun with someone's pain.",
          tr: "Kelime oyununun bedelini başkasının acısıyla ödeme.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What are the two senses of 'battery' here?",
          options: [
            "physical assault, and a power source",
            "an electric shock, and a kick",
            "a prison cell, and a warden",
          ],
          correctIndex: 0,
          hint: "Hukuki ve gündelik anlamı düşün.",
        },
        {
          id: "t1-q2",
          prompt: "Why does 'rises' suit the baker?",
          options: [
            "It refers to his new salary.",
            "It fits both bread and waking early.",
            "It announces a rise in prices.",
          ],
          correctIndex: 1,
          hint: "Hamuru ve sabahı düşün.",
        },
        {
          id: "t1-q3",
          prompt: "What decides whether a pun is acceptable?",
          options: [
            "the time of publication",
            "the mood of the story",
            "the length of the line",
          ],
          correctIndex: 1,
          hint: "İpucu 2'ye bak.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "Nobody will notice the double meaning.",
          options: [
            "I noticed it twice, in fact.",
            "Somebody will, and they'll post it.",
            "Double or quits, then.",
          ],
          correctIndex: 1,
          hint: "Riski belirt.",
        },
        {
          id: "t2-q2",
          prompt: "Can we joke about the crash?",
          options: [
            "Not while families are reading.",
            "Only on the way back.",
            "The joke crashed as well.",
          ],
          correctIndex: 0,
          hint: "Etik sınırı çiz.",
        },
        {
          id: "t2-q3",
          prompt: "Any idea for the lost tortoise?",
          options: [
            "'Slow News Day Ends Happily'?",
            "It has no fixed ideas.",
            "Lost, stolen or strayed?",
          ],
          correctIndex: 0,
          hint: "Yumuşak bir kelime oyunu öner.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["the", "story", "mood", "of", "the", "Let", "decide"],
          answer: ["Let", "the", "mood", "of", "the", "story", "decide"],
          hint: "Türkçesi: Kararı haberin havası versin.",
        },
        {
          id: "t3-q2",
          words: ["second", "is", "meaning", "The", "a", "gift"],
          answer: ["The", "second", "meaning", "is", "a", "gift"],
          hint: "Türkçesi: İkinci anlam bir armağandır.",
        },
        {
          id: "t3-q3",
          words: ["pun", "has", "unfortunate", "That", "go", "to"],
          answer: ["That", "unfortunate", "pun", "has", "to", "go"],
          hint: "Türkçesi: O talihsiz kelime oyunu gitmeli.",
        },
      ],
    },
  },
  {
    id: "c2-writing-winning-by-conceding",
    level: "C2",
    title: "Kabul ederek ikna",
    titleEn: "Winning by conceding",
    summary: "Learn how concession can win an argument.",
    summaryTr: "Karşı tarafa hak vererek ikna etmeyi öğren.",
    glossary: {
      against: "karşı",
      argument: "sav",
      bypass: "çevre yolu",
      county: "ilçe",
      deny: "inkâr etmek",
      exchange: "karşılık",
      exclamation: "ünlem",
      granted: "teslim etmek",
      hide: "saklanmak",
      honest: "dürüst",
      meadow: "çayır",
      praising: "övmek",
      tactic: "taktik",
    },
    model: {
      contactName: "Letters Editor Beatrix",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "15:16",
          text: "Your letter against the bypass opens by praising it. A tactic?",
          textTr: "Çevre yoluna karşı mektubun onu överek başlıyor. Taktik mi?",
        },
        {
          id: "m2",
          sender: "me",
          time: "15:17",
          text: "An honest one. It will save the drivers eleven minutes, and I'd be a fool to deny it.",
          textTr:
            "Dürüst bir taktik. Sürücülere on bir dakika kazandıracak, inkâr etmek aptallık olur.",
        },
        {
          id: "m3",
          sender: "them",
          time: "15:18",
          text: "Aren't you handing them the argument?",
          textTr: "Savı onların eline vermiş olmuyor musun?",
        },
        {
          id: "m4",
          sender: "me",
          time: "15:20",
          text: "I'm setting its price. 'Eleven minutes, then, in exchange for the last water meadow in the county.'",
          textTr:
            "Bedelini belirliyorum. 'On bir dakika, demek; karşılığında ilçenin son su çayırı.'",
        },
        {
          id: "m5",
          sender: "them",
          time: "15:22",
          text: "Ouch. And no exclamation marks.",
          textTr: "Of. Üstelik ünlem işareti de yok.",
        },
        {
          id: "m6",
          sender: "me",
          time: "15:23",
          text: "None needed. Once you've granted everything true, what's left has nowhere to hide.",
          textTr:
            "Gerek yok. Doğru olan her şeyi teslim edince geriye kalanın saklanacak yeri kalmaz.",
        },
      ],
    },
    practice: {
      categorize: {
        id: "categorize-1",
        instruction: "Put the phrases in the correct groups.",
        instructionTr: "İfadeleri doğru gruplara yerleştir.",
        groups: [
          {
            id: "g1",
            title: "Conceding",
            titleTr: "Hak verme",
          },
          {
            id: "g2",
            title: "Turning",
            titleTr: "Savı çevirme",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "in exchange for the last meadow",
            groupIndex: 1,
          },
          {
            id: "p2",
            text: "Granted, drivers will benefit.",
            groupIndex: 0,
          },
          {
            id: "p3",
            text: "The road will save time.",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "but consider the price",
            groupIndex: 1,
          },
          {
            id: "p5",
            text: "and what do we lose?",
            groupIndex: 1,
          },
          {
            id: "p6",
            text: "I'd be a fool to deny it.",
            groupIndex: 0,
          },
        ],
        hint: "Savı çeviren sözler kabul edilen şeyin bedelini gösterir.",
      },
      tips: [
        {
          en: "Concede in full, not grudgingly.",
          tr: "Yarım ağızla değil, tam olarak hak ver.",
        },
        {
          en: "Place the cost right after the benefit.",
          tr: "Bedeli faydanın hemen ardına koy.",
        },
        {
          en: "Let the numbers sit side by side.",
          tr: "Rakamların yan yana durmasına izin ver.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What does the concession buy the writer?",
          options: [
            "the reader's trust",
            "eleven free minutes",
            "a shorter letter",
          ],
          correctIndex: 0,
          hint: "Dürüstlüğün kazandırdığı şey.",
        },
        {
          id: "t1-q2",
          prompt: "How does 'in exchange for' work here?",
          options: [
            "It withdraws the earlier praise.",
            "It offers the council some money.",
            "It reframes a benefit as a purchase.",
          ],
          correctIndex: 2,
          hint: "Bedel ile fayda ilişkisi.",
        },
        {
          id: "t1-q3",
          prompt: "Why are no exclamation marks needed?",
          options: [
            "The contrast already does the shouting.",
            "The writer isn't really opposed.",
            "The editor has forbidden them.",
          ],
          correctIndex: 0,
          hint: "Karşıtlığın gücü.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "You're handing them the argument.",
          options: [
            "I handed it in on Friday.",
            "Shall I gift-wrap it?",
            "Only the half that was already theirs.",
          ],
          correctIndex: 2,
          hint: "Kabulün sınırını göster.",
        },
        {
          id: "t2-q2",
          prompt: "Eleven minutes is a lot.",
          options: [
            "It is. Now ask what we're paying for them.",
            "A lot is two words.",
            "About a tenth of a film.",
          ],
          correctIndex: 0,
          hint: "Kabul edip çevir.",
        },
        {
          id: "t2-q3",
          prompt: "Shouldn't you sound angrier?",
          options: [
            "Sound travels at speed.",
            "I'm furious on alternate days.",
            "The meadow can do that for me.",
          ],
          correctIndex: 2,
          hint: "Ölçülü tonu savun.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["would", "it", "I", "a", "to", "fool", "be", "deny"],
          answer: ["I", "would", "be", "a", "fool", "to", "deny", "it"],
          hint: "Türkçesi: İnkâr etsem aptallık olur.",
        },
        {
          id: "t3-q2",
          words: ["after", "Place", "the", "cost", "right", "benefit", "the"],
          answer: ["Place", "the", "cost", "right", "after", "the", "benefit"],
          hint: "Türkçesi: Bedeli faydanın hemen ardına koy.",
        },
        {
          id: "t3-q3",
          words: ["the", "last", "meadow", "Eleven", "minutes", "against"],
          answer: ["Eleven", "minutes", "against", "the", "last", "meadow"],
          hint: "Türkçesi: Son çayıra karşı on bir dakika.",
        },
      ],
    },
  },
  {
    id: "c2-writing-quoting-out-of-context",
    level: "C2",
    title: "Bağlamından koparılmış alıntı",
    titleEn: "Quoting out of context",
    summary: "Learn how to quote without distorting.",
    summaryTr: "Alıntıyı anlamını çarpıtmadan kullanmayı öğren.",
    glossary: {
      accuracy: "doğruluk",
      bar: "ölçüt",
      blurb: "kapak yazısı",
      critic: "eleştirmen",
      damaging: "zarar veren",
      dull: "sıkıcı",
      lie: "yalan",
      marketing: "pazarlama",
      quotation: "alıntı",
      quoted: "alıntılamak",
      recognise: "tanımak",
      shorten: "kısaltmak",
      talent: "yetenek",
      triumph: "zafer",
    },
    model: {
      contactName: "Fact-checker Priya",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "09:01",
          text: "The blurb reads 'A triumph!' What did the critic actually write?",
          textTr:
            "Kapakta 'Bir zafer!' yazıyor. Eleştirmen gerçekte ne yazmıştı?",
        },
        {
          id: "m2",
          sender: "me",
          time: "09:03",
          text: "'A triumph of marketing over talent.'",
          textTr: "'Pazarlamanın yeteneğe karşı zaferi.'",
        },
        {
          id: "m3",
          sender: "them",
          time: "09:05",
          text: "Dear me. Every word quoted is hers, and the quotation is a lie.",
          textTr: "Aman. Alıntılanan her sözcük onun ama alıntı bir yalan.",
        },
        {
          id: "m4",
          sender: "me",
          time: "09:07",
          text: "Which is why accuracy is too low a bar. The test is whether she'd recognise her own thought.",
          textTr:
            "İşte bu yüzden doğruluk fazla alçak bir ölçüt. Asıl sınav, kendi düşüncesini tanıyıp tanımayacağı.",
        },
        {
          id: "m5",
          sender: "them",
          time: "09:09",
          text: "And when I must shorten?",
          textTr: "Ya kısaltmak zorundaysam?",
        },
        {
          id: "m6",
          sender: "me",
          time: "09:10",
          text: "Then the dots should mark what is dull, never what is damaging.",
          textTr:
            "O zaman üç nokta sıkıcı olanı göstermeli, asla zarar vereni değil.",
        },
      ],
    },
    practice: {
      categorize: {
        id: "categorize-1",
        instruction: "Put the phrases in the correct groups.",
        instructionTr: "İfadeleri doğru gruplara yerleştir.",
        groups: [
          {
            id: "g1",
            title: "Fair shortening",
            titleTr: "Adil kısaltma",
          },
          {
            id: "g2",
            title: "Distortion",
            titleTr: "Çarpıtma",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "stopping before 'but'",
            groupIndex: 1,
          },
          {
            id: "p2",
            text: "trimming a list of dates",
            groupIndex: 0,
          },
          {
            id: "p3",
            text: "removing 'of marketing over talent'",
            groupIndex: 1,
          },
          {
            id: "p4",
            text: "dropping the word 'not'",
            groupIndex: 1,
          },
          {
            id: "p5",
            text: "leaving out a digression",
            groupIndex: 0,
          },
          {
            id: "p6",
            text: "cutting a repeated example",
            groupIndex: 0,
          },
        ],
        hint: "Çarpıtma, anlamı değiştiren bölümü çıkarır.",
      },
      tips: [
        {
          en: "Read the paragraph before and after the quotation.",
          tr: "Alıntının önceki ve sonraki paragrafını oku.",
        },
        {
          en: "Ask whether the speaker would accept your version.",
          tr: "Konuşanın senin aktarımını kabul edip etmeyeceğini sor.",
        },
        {
          en: "Never cut a condition or a doubt.",
          tr: "Bir koşulu veya kuşkuyu asla çıkarma.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "How can true words make a false quotation?",
          options: [
            "by appearing on a cover",
            "by losing what limited them",
            "by being printed in italics",
          ],
          correctIndex: 1,
          hint: "Çıkarılan sözcüklerin işlevine bak.",
        },
        {
          id: "t1-q2",
          prompt: "What does 'too low a bar' mean?",
          options: [
            "a badly designed doorway",
            "an unreasonable request",
            "not a demanding enough standard",
          ],
          correctIndex: 2,
          hint: "Ölçütün yetersizliği.",
        },
        {
          id: "t1-q3",
          prompt: "Which cut would distort?",
          options: [
            "dropping a repeated date",
            "dropping a second greeting",
            "dropping 'provided that it is tested'",
          ],
          correctIndex: 2,
          hint: "Koşulu ortadan kaldıranı seç.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "But she did write 'a triumph'.",
          options: [
            "In very neat handwriting, too.",
            "She wrote four more words that undo it.",
            "Then she should have won it.",
          ],
          correctIndex: 1,
          hint: "Eksik kısmı göster.",
        },
        {
          id: "t2-q2",
          prompt: "May I use dots here?",
          options: [
            "Yes, if nothing damaging disappears in them.",
            "Join them and see.",
            "Dots are for ladybirds.",
          ],
          correctIndex: 0,
          hint: "Koşulu belirt.",
        },
        {
          id: "t2-q3",
          prompt: "How do I check a quotation?",
          options: [
            "Read the whole page around it.",
            "Weigh it in both hands.",
            "It's cheque in the bank.",
          ],
          correctIndex: 0,
          hint: "Yöntemi söyle.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["hers", "is", "word", "Every", "it", "but", "lies"],
          answer: ["Every", "word", "is", "hers", "but", "it", "lies"],
          hint: "Türkçesi: Her sözcük onun ama yalan söylüyor.",
        },
        {
          id: "t3-q2",
          words: ["cut", "or", "Never", "a", "a", "doubt", "condition"],
          answer: ["Never", "cut", "a", "condition", "or", "a", "doubt"],
          hint: "Türkçesi: Bir koşulu veya kuşkuyu asla çıkarma.",
        },
        {
          id: "t3-q3",
          words: ["thought", "her", "she", "Would", "recognise", "own"],
          answer: ["Would", "she", "recognise", "her", "own", "thought"],
          hint: "Türkçesi: Kendi düşüncesini tanır mıydı?",
        },
      ],
    },
  },
  {
    id: "c2-writing-the-first-line-of-a-novel",
    level: "C2",
    title: "Romanın ilk cümlesi",
    titleEn: "The first line of a novel",
    summary: "Learn how to write an opening line that earns the second.",
    summaryTr: "Okuru tek cümlede içeri alan bir açılış kurmayı öğren.",
    glossary: {
      already: "şimdiden",
      answers: "cevaplamak",
      behind: "arkasında",
      door: "kapı",
      either: "de",
      family: "aile",
      lawyer: "avukat",
      openings: "açılış",
      ring: "aramak",
      sold: "satmak",
      weather: "hava durumu",
      whole: "koca, bütün",
    },
    model: {
      contactName: "Slush Pile Reader Finn",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "15:01",
          text: "I've read ninety openings today. Seventy-one had weather in them.",
          textTr:
            "Bugün doksan açılış okudum. Yetmiş birinde hava durumu vardı.",
        },
        {
          id: "m2",
          sender: "me",
          time: "15:02",
          text: "And the one you kept?",
          textTr: "Peki ayırdığın?",
        },
        {
          id: "m3",
          sender: "them",
          time: "15:04",
          text: "'My mother sold the house while I was in it.'",
          textTr: "'Annem, ben içindeyken evi sattı.'",
        },
        {
          id: "m4",
          sender: "me",
          time: "15:05",
          text: "A whole family in ten words, and I already want to ring a lawyer.",
          textTr:
            "On sözcükte koca bir aile; ben şimdiden avukat aramak istiyorum.",
        },
        {
          id: "m5",
          sender: "them",
          time: "15:06",
          text: "What do you think it's doing?",
          textTr: "Sence ne yapıyor?",
        },
        {
          id: "m6",
          sender: "me",
          time: "15:08",
          text: "It answers one question and opens three. It isn't showing off, either; it's just closing the door behind us.",
          textTr:
            "Bir soruyu cevaplayıp üç soru açıyor. Gösteriş de yapmıyor, yalnızca kapıyı arkamızdan kapatıyor.",
        },
      ],
    },
    practice: {
      categorize: {
        id: "categorize-1",
        instruction: "Put the phrases in the correct groups.",
        instructionTr: "İfadeleri doğru gruplara yerleştir.",
        groups: [
          {
            id: "g1",
            title: "Opens questions",
            titleTr: "Soru açan",
          },
          {
            id: "g2",
            title: "Merely sets a scene",
            titleTr: "Yalnızca ortam kuran",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "We buried him twice.",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "The sun rose over the hills.",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "My mother sold the house while I was in it.",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "The dog knew before we did.",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "It was a cold, grey morning.",
            groupIndex: 1,
          },
          {
            id: "p6",
            text: "London was busy that day.",
            groupIndex: 1,
          },
        ],
        hint: "Soru açan cümlede çözülmeyi bekleyen bir tuhaflık vardır.",
      },
      tips: [
        {
          en: "Raise more questions than you settle.",
          tr: "Çözdüğünden fazla soru uyandır.",
        },
        {
          en: "Prefer trouble to scenery.",
          tr: "Manzaradan çok sorunu tercih et.",
        },
        {
          en: "Promise only what the book can deliver.",
          tr: "Yalnızca kitabın verebileceği şeyi vadet.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "Why did the mother's line stand out?",
          options: [
            "It describes the house in detail.",
            "It contains a conflict, calmly stated.",
            "It is the longest of the ninety.",
          ],
          correctIndex: 1,
          hint: "Sakin söylenen çatışmaya bak.",
        },
        {
          id: "t1-q2",
          prompt: "What does 'closing the door behind us' suggest?",
          options: [
            "The house has been locked up.",
            "The reader wants to leave.",
            "We are now inside the story.",
          ],
          correctIndex: 2,
          hint: "Okurun hikâyeye girmesi.",
        },
        {
          id: "t1-q3",
          prompt: "What is the danger of a brilliant opening?",
          options: [
            "The book may not live up to it.",
            "Readers rarely notice first lines.",
            "Agents prefer descriptions of weather.",
          ],
          correctIndex: 0,
          hint: "İpucu 3'ü düşün.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "'It was a cold, grey morning.'",
          options: [
            "Mornings are so early, aren't they?",
            "Take a scarf, in that case.",
            "And what went wrong in it?",
          ],
          correctIndex: 2,
          hint: "Sorun iste.",
        },
        {
          id: "t2-q2",
          prompt: "What makes this line work?",
          options: [
            "I need to know what happened next.",
            "It has a good engine.",
            "Work starts at nine sharp.",
          ],
          correctIndex: 0,
          hint: "Okurdaki etkisini söyle.",
        },
        {
          id: "t2-q3",
          prompt: "Should I begin with a murder?",
          options: [
            "Begin with the soup, usually.",
            "Only if the rest can live up to it.",
            "Murder is against the rules.",
          ],
          correctIndex: 1,
          hint: "Vaadin sınırını belirt.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["buried", "uncle", "twice", "summer", "that", "my", "We"],
          answer: ["We", "buried", "my", "uncle", "twice", "that", "summer"],
          hint: "Türkçesi: O yaz amcamı iki kez gömdük.",
        },
        {
          id: "t3-q2",
          words: ["three", "It", "answers", "question", "opens", "and", "one"],
          answer: ["It", "answers", "one", "question", "and", "opens", "three"],
          hint: "Türkçesi: Bir soruyu cevaplayıp üç soru açıyor.",
        },
        {
          id: "t3-q3",
          words: ["to", "scenery", "trouble", "Prefer"],
          answer: ["Prefer", "trouble", "to", "scenery"],
          hint: "Türkçesi: Manzaradan çok sorunu tercih et.",
        },
      ],
    },
  },
  {
    id: "c2-writing-how-to-end-an-essay",
    level: "C2",
    title: "Denemeyi bitirmek",
    titleEn: "How to end an essay",
    summary: "Learn how to end without summing up.",
    summaryTr: "Özetlemeden, yankılanan bir son yazmayı öğren.",
    glossary: {
      aunt: "teyze",
      begin: "başlamak",
      complex: "karmaşık",
      conclusion: "sonuç",
      forgot: "unutmak",
      key: "anahtar",
      keys: "anahtar",
      labelled: "etiket",
      labels: "etiket",
      memory: "bellek",
      moral: "ders",
      owe: "borçlu olmak",
      owed: "borçlu olmak",
      turns: "dönmek",
      until: "-e kadar",
    },
    model: {
      contactName: "Essay Mentor Celeste",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "13:39",
          text: "'In conclusion, memory is complex.' You had me until then.",
          textTr:
            "'Sonuç olarak bellek karmaşıktır.' O ana kadar beni yakalamıştın.",
        },
        {
          id: "m2",
          sender: "me",
          time: "13:40",
          text: "I panicked. I felt that I owed the reader a moral.",
          textTr: "Panikledim. Okura bir ders borçluymuşum gibi hissettim.",
        },
        {
          id: "m3",
          sender: "them",
          time: "13:41",
          text: "You owe her a last look. Where did the essay begin?",
          textTr: "Ona son bir bakış borçlusun. Deneme nerede başlıyordu?",
        },
        {
          id: "m4",
          sender: "me",
          time: "13:43",
          text: "With my aunt, who labelled every key and then forgot what the labels meant.",
          textTr:
            "Her anahtarı etiketleyip sonra etiketlerin anlamını unutan teyzemle.",
        },
        {
          id: "m5",
          sender: "them",
          time: "13:45",
          text: "And at the end?",
          textTr: "Ya sonda?",
        },
        {
          id: "m6",
          sender: "me",
          time: "13:47",
          text: "I try one of her keys in my own front door. It turns. I'll stop there, I think.",
          textTr:
            "Anahtarlarından birini kendi sokak kapımda deniyorum. Dönüyor. Sanırım orada duracağım.",
        },
      ],
    },
    practice: {
      categorize: {
        id: "categorize-1",
        instruction: "Put the phrases in the correct groups.",
        instructionTr: "İfadeleri doğru gruplara yerleştir.",
        groups: [
          {
            id: "g1",
            title: "Echoing ending",
            titleTr: "Yankılanan son",
          },
          {
            id: "g2",
            title: "Closing formula",
            titleTr: "Kapanış kalıbı",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "One of her keys turns in my door.",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "To sum up, families matter.",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "Only time will tell.",
            groupIndex: 1,
          },
          {
            id: "p4",
            text: "The labels are blank now.",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "I still set two cups.",
            groupIndex: 0,
          },
          {
            id: "p6",
            text: "In conclusion, memory is complex.",
            groupIndex: 1,
          },
        ],
        hint: "Yankılanan son, açıklama yerine bir görüntü bırakır.",
      },
      tips: [
        {
          en: "Return to an early image, changed.",
          tr: "Baştaki bir imgeye, değişmiş hâliyle dön.",
        },
        {
          en: "Stop one sentence sooner than feels safe.",
          tr: "Güvenli gelenden bir cümle önce dur.",
        },
        {
          en: "Don't explain the image you've just earned.",
          tr: "Hak ettiğin imgeyi açıklama.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "Why is the key ending stronger?",
          options: [
            "It finally defines what memory is.",
            "It solves a mystery about a burglary.",
            "It lets an image carry the meaning.",
          ],
          correctIndex: 2,
          hint: "Açıklama yerine ne bıraktığına bak.",
        },
        {
          id: "t1-q2",
          prompt: "What does 'You had me until then' mean?",
          options: [
            "I belonged to you for a while.",
            "I was convinced up to that point.",
            "You kept me waiting until late.",
          ],
          correctIndex: 1,
          hint: "Okurun ilgisinin koptuğu an.",
        },
        {
          id: "t1-q3",
          prompt: "What should happen to the opening image?",
          options: [
            "It should return, altered.",
            "It should be explained in full.",
            "It should be quietly deleted.",
          ],
          correctIndex: 0,
          hint: "İpucu 1'e bak.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "I feel I owe them a moral.",
          options: [
            "You owe them a last look, no more.",
            "Morals are payable in advance.",
            "How much do you owe, exactly?",
          ],
          correctIndex: 0,
          hint: "Ders verme isteğini yumuşat.",
        },
        {
          id: "t2-q2",
          prompt: "Won't they wonder what it means?",
          options: [
            "It means business, clearly.",
            "I rather hope they will.",
            "They'll wonder where the bus is.",
          ],
          correctIndex: 1,
          hint: "Açık sonu savun.",
        },
        {
          id: "t2-q3",
          prompt: "Shall I add one more sentence?",
          options: [
            "Sentences come in dozens.",
            "One more for the road, then.",
            "Try taking one away instead.",
          ],
          correctIndex: 2,
          hint: "Erken durmayı öner.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["in", "door", "One", "her", "turns", "of", "my", "keys"],
          answer: ["One", "of", "her", "keys", "turns", "in", "my", "door"],
          hint: "Türkçesi: Anahtarlarından biri benim kapımda dönüyor.",
        },
        {
          id: "t3-q2",
          words: ["at", "the", "an", "to", "early", "image", "end", "Return"],
          answer: ["Return", "to", "an", "early", "image", "at", "the", "end"],
          hint: "Türkçesi: Sonda baştaki bir imgeye dön.",
        },
        {
          id: "t3-q3",
          words: ["sooner", "than", "safe", "feels", "Stop", "entirely"],
          answer: ["Stop", "sooner", "than", "feels", "entirely", "safe"],
          hint: "Türkçesi: Tamamen güvenli gelenden daha erken dur.",
        },
      ],
    },
  },
  {
    id: "c2-writing-dissecting-a-non-apology",
    level: "C2",
    title: "Özür olmayan özür",
    titleEn: "Dissecting a non-apology",
    summary: "Learn how to take apart a false apology and write a true one.",
    summaryTr: "Sahte bir özrü çözümleyip gerçeğini yazmayı öğren.",
    glossary: {
      admits: "kabul etmek",
      cause: "neden",
      caused: "neden",
      dissect: "incelemek",
      doubts: "kuşkulanmak",
      false: "yanlış",
      lazy: "tembel",
      minister: "bakan",
      nurses: "hemşire",
      observe: "dikkatle bakmak",
      offence: "kırgınlık",
      regret: "üzüntü duymak",
      regrets: "üzüntü duymak",
      spine: "omurga",
      wanders: "dolaşmak",
    },
    model: {
      contactName: "Rhetoric Lecturer Osman",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "08:14",
          text: "The minister: 'I regret any offence that may have been caused.' Dissect it, please.",
          textTr:
            "Bakan: 'Neden olunmuş olabilecek her türlü kırgınlıktan üzüntü duyuyorum.' İncele lütfen.",
        },
        {
          id: "m2",
          sender: "me",
          time: "08:15",
          text: "'Any' doubts it happened, 'may' doubts it again, and 'caused' wanders in without a cause.",
          textTr:
            "'Any' olduğundan kuşkulanıyor, 'may' bir daha kuşkulanıyor, 'caused' da nedensiz ortada dolaşıyor.",
        },
        {
          id: "m3",
          sender: "them",
          time: "08:17",
          text: "And 'regret'?",
          textTr: "Ya 'regret'?",
        },
        {
          id: "m4",
          sender: "me",
          time: "08:19",
          text: "One regrets the rain. It costs nothing and admits nothing.",
          textTr:
            "İnsan yağmura da üzülür. Hiçbir bedeli yoktur, hiçbir şeyi kabul etmez.",
        },
        {
          id: "m5",
          sender: "them",
          time: "08:20",
          text: "So give me the version with a spine.",
          textTr: "O zaman bana omurgası olan hâlini ver.",
        },
        {
          id: "m6",
          sender: "me",
          time: "08:22",
          text: "'I called the nurses lazy. It was false, I knew it, and I am sorry.' Observe who does the verbs.",
          textTr:
            "'Hemşirelere tembel dedim. Bu yanlıştı, bunu biliyordum ve özür dilerim.' Fiilleri kimin yaptığına bak.",
        },
      ],
    },
    practice: {
      categorize: {
        id: "categorize-1",
        instruction: "Put the phrases in the correct groups.",
        instructionTr: "İfadeleri doğru gruplara yerleştir.",
        groups: [
          {
            id: "g1",
            title: "Evades",
            titleTr: "Kaçınan",
          },
          {
            id: "g2",
            title: "Admits",
            titleTr: "Kabul eden",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "if anyone was upset",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "I was wrong to say so.",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "any offence that may have been caused",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "It was false, and I knew it.",
            groupIndex: 1,
          },
          {
            id: "p5",
            text: "I called the nurses lazy.",
            groupIndex: 1,
          },
          {
            id: "p6",
            text: "mistakes were made",
            groupIndex: 0,
          },
        ],
        hint: "Kabul eden cümlelerin öznesi suçu işleyen kişidir.",
      },
      tips: [
        {
          en: "Name the act, not the reaction to it.",
          tr: "Yarattığı tepkiyi değil, eylemi adlandır.",
        },
        {
          en: "Use I with an active verb.",
          tr: "Etken bir fiille birlikte I kullan.",
        },
        {
          en: "Ask for nothing in return, not even forgiveness.",
          tr: "Karşılığında hiçbir şey isteme, bağışlanmayı bile.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What do 'any' and 'may' have in common here?",
          options: [
            "Both cast doubt on the offence.",
            "Both identify the victims.",
            "Both make the regret stronger.",
          ],
          correctIndex: 0,
          hint: "Kesinliği nasıl azalttıklarına bak.",
        },
        {
          id: "t1-q2",
          prompt: "What is the point of 'One regrets the rain'?",
          options: [
            "Regret need not imply guilt.",
            "Politicians dislike bad weather.",
            "The speech was given outdoors.",
          ],
          correctIndex: 0,
          hint: "Üzülmek ile sorumluluk arasındaki fark.",
        },
        {
          id: "t1-q3",
          prompt: "What does 'a version with a spine' ask for?",
          options: [
            "greater length",
            "a hardback edition",
            "courage and responsibility",
          ],
          correctIndex: 2,
          hint: "Omurgalı olmak deyimini düşün.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "He said that he regretted it.",
          options: [
            "I regret the soup myself.",
            "Regretted what, exactly? Notice that it's missing.",
            "He says that about everyone.",
          ],
          correctIndex: 1,
          hint: "Eksik nesneyi göster.",
        },
        {
          id: "t2-q2",
          prompt: "Isn't 'if anyone was upset' polite?",
          options: [
            "Anyone who's anyone was upset.",
            "If only it had been sunny.",
            "It moves the fault to the injured.",
          ],
          correctIndex: 2,
          hint: "Suçun nereye kaydığını açıkla.",
        },
        {
          id: "t2-q3",
          prompt: "How should a real apology begin?",
          options: [
            "With a cough and a glass of water.",
            "It began in the Middle Ages.",
            "With 'I', and then with the deed.",
          ],
          correctIndex: 2,
          hint: "Yapıyı belirt.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["I", "called", "week", "nurses", "lazy", "last", "the"],
          answer: ["I", "called", "the", "nurses", "lazy", "last", "week"],
          hint: "Türkçesi: Geçen hafta hemşirelere tembel dedim.",
        },
        {
          id: "t3-q2",
          words: ["reaction", "act", "Name", "and", "the", "the", "not"],
          answer: ["Name", "the", "act", "and", "not", "the", "reaction"],
          hint: "Türkçesi: Tepkiyi değil, eylemi adlandır.",
        },
        {
          id: "t3-q3",
          words: ["costs", "admits", "and", "Regret", "nothing", "nothing"],
          answer: ["Regret", "admits", "nothing", "and", "costs", "nothing"],
          hint: "Türkçesi: Üzüntü hiçbir şeyi kabul etmez ve bedelsizdir.",
        },
      ],
    },
  },
  {
    id: "c2-writing-writing-around-a-loss",
    level: "C2",
    title: "Yası yazmak",
    titleEn: "Writing around a loss",
    summary: "Learn how to write about grief through what remains.",
    summaryTr: "Kaybı eşyalar ve boşluklar üzerinden yazmayı öğren.",
    glossary: {
      closed: "kapatmak",
      explain: "açıklamak",
      grief: "yas",
      hook: "askı",
      leave: "bırakmak",
      left: "bırakmak",
      lift: "kaldırmak",
      pocket: "cep",
      pockets: "cep",
      poem: "şiir",
      raincoat: "yağmurluk",
      reached: "ulaşmak",
      sentence: "cümle",
      son: "oğul",
    },
    model: {
      contactName: "Poet Maelle",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "15:18",
          text: "I've tried to write about my son for a year. The word 'grief' just sits there.",
          textTr:
            "Bir yıldır oğlum hakkında yazmaya çalışıyorum. 'Yas' sözcüğü öylece duruyor.",
        },
        {
          id: "m2",
          sender: "me",
          time: "15:19",
          text: "Perhaps it's too large to lift. What's on the hook by your door?",
          textTr:
            "Belki kaldırılamayacak kadar büyüktür. Kapının yanındaki askıda ne var?",
        },
        {
          id: "m3",
          sender: "them",
          time: "15:20",
          text: "His raincoat. I take the pockets in turn. I haven't reached the left one.",
          textTr:
            "Yağmurluğu. Cepleri sırayla ele alıyorum. Henüz soldakine gelmedim.",
        },
        {
          id: "m4",
          sender: "me",
          time: "15:21",
          text: "I don't think you need to explain that sentence to anyone.",
          textTr: "O cümleyi kimseye açıklaman gerektiğini sanmıyorum.",
        },
        {
          id: "m5",
          sender: "them",
          time: "15:22",
          text: "It isn't a poem, though. It's only what I do.",
          textTr: "Ama şiir değil ki. Yalnızca yaptığım şey.",
        },
        {
          id: "m6",
          sender: "me",
          time: "15:24",
          text: "Then write what you do, and leave the left pocket closed. We'll all stand there with you.",
          textTr:
            "O zaman yaptığını yaz ve sol cebi kapalı bırak. Hepimiz orada seninle dururuz.",
        },
      ],
    },
    practice: {
      categorize: {
        id: "categorize-1",
        instruction: "Put the phrases in the correct groups.",
        instructionTr: "İfadeleri doğru gruplara yerleştir.",
        groups: [
          {
            id: "g1",
            title: "Things that remain",
            titleTr: "Geride kalanlar",
          },
          {
            id: "g2",
            title: "Large words",
            titleTr: "Büyük sözcükler",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "the unopened pocket",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "heartbreak",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "grief",
            groupIndex: 1,
          },
          {
            id: "p4",
            text: "a second toothbrush",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "eternity",
            groupIndex: 1,
          },
          {
            id: "p6",
            text: "the raincoat on the hook",
            groupIndex: 0,
          },
        ],
        hint: "Geride kalanlar elle dokunulabilen şeylerdir.",
      },
      tips: [
        {
          en: "Write the object, not the emotion.",
          tr: "Duyguyu değil, nesneyi yaz.",
        },
        {
          en: "Leave a silence where one exists.",
          tr: "Sessizliğin olduğu yerde sessizlik bırak.",
        },
        {
          en: "Give yourself permission to stop.",
          tr: "Kendine durma izni ver.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "Why does the left pocket matter so much?",
          options: [
            "It shows the coat needs repair.",
            "It holds a farewell not yet made.",
            "It contains an important document.",
          ],
          correctIndex: 1,
          hint: "Ertelenen vedayı düşün.",
        },
        {
          id: "t1-q2",
          prompt: "What does the poet advise about explaining?",
          options: [
            "Define grief at the start.",
            "Leave the image to speak alone.",
            "Add a note for the reader.",
          ],
          correctIndex: 1,
          hint: "Açıklamama önerisine bak.",
        },
        {
          id: "t1-q3",
          prompt: "Why might 'grief' fail on the page?",
          options: [
            "It is too general to be held.",
            "It is an old-fashioned term.",
            "It is hard to pronounce.",
          ],
          correctIndex: 0,
          hint: "Kaldırılamayacak kadar büyük olması.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "It's only what I do.",
          options: [
            "Do is an auxiliary verb.",
            "That may be all a poem needs.",
            "Then do something else.",
          ],
          correctIndex: 1,
          hint: "Nazikçe cesaret ver.",
        },
        {
          id: "t2-q2",
          prompt: "I can't open that pocket.",
          options: [
            "Pockets are overrated anyway.",
            "Try a pair of pliers.",
            "Then let it stay closed, on the page as well.",
          ],
          correctIndex: 2,
          hint: "Sınıra saygı göster.",
        },
        {
          id: "t2-q3",
          prompt: "Should I say how sad I am?",
          options: [
            "Yes, on a scale of ten.",
            "The raincoat has already told us.",
            "Sadness is on the next floor.",
          ],
          correctIndex: 1,
          hint: "Nesnenin gücünü hatırlat.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["object", "not", "the", "emotion", "Write", "and", "the"],
          answer: ["Write", "the", "object", "and", "not", "the", "emotion"],
          hint: "Türkçesi: Duyguyu değil, nesneyi yaz.",
        },
        {
          id: "t3-q2",
          words: ["the", "left", "pocket", "closed", "Leave"],
          answer: ["Leave", "the", "left", "pocket", "closed"],
          hint: "Türkçesi: Sol cebi kapalı bırak.",
        },
        {
          id: "t3-q3",
          words: ["raincoat", "by", "door", "the", "His", "still", "hangs"],
          answer: ["His", "raincoat", "still", "hangs", "by", "the", "door"],
          hint: "Türkçesi: Yağmurluğu hâlâ kapının yanında asılı.",
        },
      ],
    },
  },
  {
    id: "c2-writing-shifting-register-mid-text",
    level: "C2",
    title: "Üslup kırılması",
    titleEn: "Shifting register mid-text",
    summary: "Learn how to change register on purpose.",
    summaryTr: "Metin içinde dil düzeyini bilinçle değiştirmeyi öğren.",
    glossary: {
      bonkers: "zırva, çılgınca",
      constitution: "anayasa",
      contrary: "aksi",
      finally: "sonunda",
      frankly: "açıkçası",
      habit: "alışkanlık",
      mannerism: "özenti",
      nodding: "başıyla onaylamak",
      prose: "düzyazı",
      saved: "biriktirmek",
      slang: "argo",
      stately: "ağırbaşlı",
    },
    model: {
      contactName: "Stylist Quentin",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "15:41",
          text: "Three paragraphs of stately prose on the constitution, and then: 'Which is, frankly, bonkers.'",
          textTr:
            "Anayasa üzerine üç paragraf ağırbaşlı düzyazı, ardından: 'Ki bu, açıkçası, zırva.'",
        },
        {
          id: "m2",
          sender: "me",
          time: "15:43",
          text: "Too much?",
          textTr: "Fazla mı kaçtı?",
        },
        {
          id: "m3",
          sender: "them",
          time: "15:44",
          text: "On the contrary. I'd been nodding along, and that woke me up.",
          textTr: "Aksine. Dalgın dalgın onaylıyordum, o cümle beni uyandırdı.",
        },
        {
          id: "m4",
          sender: "me",
          time: "15:46",
          text: "It's the only slang in the piece. I'd saved up for it.",
          textTr: "Yazıdaki tek argo o. Onun için para biriktirmiş gibiydim.",
        },
        {
          id: "m5",
          sender: "them",
          time: "15:47",
          text: "And if you did it again on the next page?",
          textTr: "Ya sonraki sayfada yine yapsaydın?",
        },
        {
          id: "m6",
          sender: "me",
          time: "15:48",
          text: "It'd be a habit, then a mannerism, and finally a reason to stop reading.",
          textTr:
            "Alışkanlık, sonra özenti, sonunda da okumayı bırakma nedeni olurdu.",
        },
      ],
    },
    practice: {
      categorize: {
        id: "categorize-1",
        instruction: "Put the phrases in the correct groups.",
        instructionTr: "İfadeleri doğru gruplara yerleştir.",
        groups: [
          {
            id: "g1",
            title: "Elevated",
            titleTr: "Ağırbaşlı",
          },
          {
            id: "g2",
            title: "Colloquial",
            titleTr: "Gündelik",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "a bit of a mess",
            groupIndex: 1,
          },
          {
            id: "p2",
            text: "the constitution stipulates",
            groupIndex: 0,
          },
          {
            id: "p3",
            text: "notwithstanding the foregoing",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "frankly bonkers",
            groupIndex: 1,
          },
          {
            id: "p5",
            text: "they'd made it up",
            groupIndex: 1,
          },
          {
            id: "p6",
            text: "a matter of some gravity",
            groupIndex: 0,
          },
        ],
        hint: "Gündelik ifadeler konuşma dilinde rahatça kullanılır.",
      },
      tips: [
        {
          en: "Earn the shift with a long, steady build-up.",
          tr: "Kırılmayı uzun ve düzenli bir hazırlıkla hak et.",
        },
        {
          en: "Shift once, at the point that matters most.",
          tr: "En önemli noktada, bir kez kır.",
        },
        {
          en: "Check that the joke serves the argument.",
          tr: "Şakanın sava hizmet ettiğini denetle.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What does 'I'd saved up for it' mean?",
          options: [
            "The slang had been used before.",
            "The restraint made the word affordable.",
            "The dictionary was expensive.",
          ],
          correctIndex: 1,
          hint: "Birikim benzetmesini çöz.",
        },
        {
          id: "t1-q2",
          prompt: "Why did the word 'bonkers' work?",
          options: [
            "It broke an expectation the prose had built.",
            "It softened the criticism.",
            "It is a precise legal term.",
          ],
          correctIndex: 0,
          hint: "Öncesindeki ağırbaşlılığı düşün.",
        },
        {
          id: "t1-q3",
          prompt: "What is a 'mannerism' in writing?",
          options: [
            "a polite way to greet readers",
            "a rule taught to beginners",
            "a habit that draws attention to itself",
          ],
          correctIndex: 2,
          hint: "Alışkanlığın bir sonraki aşaması.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "Isn't 'bonkers' too informal?",
          options: [
            "Bonkers is by the seaside.",
            "Once, it's a lightning strike.",
            "Then wear it with a tie.",
          ],
          correctIndex: 1,
          hint: "Tek kullanımın etkisini savun.",
        },
        {
          id: "t2-q2",
          prompt: "Shall I do it on every page?",
          options: [
            "Then nobody would be startled.",
            "Do it, and do it standing up.",
            "Every page has two sides.",
          ],
          correctIndex: 0,
          hint: "Tekrarın sonucunu belirt.",
        },
        {
          id: "t2-q3",
          prompt: "Where should the shift come?",
          options: [
            "Where the argument turns absurd.",
            "Between fourth and fifth gear.",
            "By the evening post.",
          ],
          correctIndex: 0,
          hint: "Yerini söyle.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["register", "Shift", "only", "the", "once"],
          answer: ["Shift", "the", "register", "only", "once"],
          hint: "Türkçesi: Dil düzeyini yalnızca bir kez değiştir.",
        },
        {
          id: "t3-q2",
          words: ["slang", "me", "word", "up", "woke", "The"],
          answer: ["The", "slang", "word", "woke", "me", "up"],
          hint: "Türkçesi: Argo sözcük beni uyandırdı.",
        },
        {
          id: "t3-q3",
          words: ["a", "becomes", "habit", "mannerism", "soon", "A"],
          answer: ["A", "habit", "soon", "becomes", "a", "mannerism"],
          hint: "Türkçesi: Alışkanlık çok geçmeden özentiye dönüşür.",
        },
      ],
    },
  },
  {
    id: "c2-writing-anaphora-and-the-public-speech",
    level: "C2",
    title: "Tekrarın gücü",
    titleEn: "Anaphora and the public speech",
    summary: "Learn how to build a refrain, and when to break it.",
    summaryTr: "Tekrarı ne zaman kuracağını ve ne zaman kıracağını öğren.",
    glossary: {
      absence: "yokluk",
      asked: "sormak",
      autopilot: "otopilot",
      break: "kırmak",
      clapping: "alkışlamak",
      cold: "soğuk",
      course: "elbette (of course)",
      instinct: "içgüdü",
      marchers: "yürüyüşçü",
      miners: "madenci",
      pattern: "kalıp",
      remember: "hatırlamak",
    },
    model: {
      contactName: "Speechwriter Imani",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "10:51",
          text: "'We remember the miners. We remember the marchers. We remember the mothers.' And then what?",
          textTr:
            "'Madencileri hatırlıyoruz. Yürüyenleri hatırlıyoruz. Anneleri hatırlıyoruz.' Sonra ne?",
        },
        {
          id: "m2",
          sender: "me",
          time: "10:52",
          text: "A fourth, by instinct. But they'd be clapping on autopilot.",
          textTr: "İçgüdüyle bir dördüncüsü. Ama ezbere alkışlıyor olurlardı.",
        },
        {
          id: "m3",
          sender: "them",
          time: "10:53",
          text: "So we break it.",
          textTr: "O hâlde kırıyoruz.",
        },
        {
          id: "m4",
          sender: "me",
          time: "10:54",
          text: "'We remember the mothers. They, of course, were never asked.'",
          textTr: "'Anneleri hatırlıyoruz. Onlara elbette hiç sorulmadı.'",
        },
        {
          id: "m5",
          sender: "them",
          time: "10:56",
          text: "The room will go cold.",
          textTr: "Salon buz kesecek.",
        },
        {
          id: "m6",
          sender: "me",
          time: "10:57",
          text: "I hope so. The pattern was only there so that its absence could be heard.",
          textTr: "Umarım. Kalıp, yalnızca yokluğu duyulabilsin diye oradaydı.",
        },
      ],
    },
    practice: {
      categorize: {
        id: "categorize-1",
        instruction: "Put the phrases in the correct groups.",
        instructionTr: "İfadeleri doğru gruplara yerleştir.",
        groups: [
          {
            id: "g1",
            title: "Building the pattern",
            titleTr: "Kalıbı kurmak",
          },
          {
            id: "g2",
            title: "Breaking the pattern",
            titleTr: "Kalıbı kırmak",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "We remember the mothers.",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "Nobody remembers the cook.",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "We remember the miners.",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "But who wrote it down?",
            groupIndex: 1,
          },
          {
            id: "p5",
            text: "We remember the marchers.",
            groupIndex: 0,
          },
          {
            id: "p6",
            text: "They were never asked.",
            groupIndex: 1,
          },
        ],
        hint: "Kalıbı kıran cümleler We remember ile başlamaz.",
      },
      tips: [
        {
          en: "Set the pattern in three beats at most.",
          tr: "Kalıbı en fazla üç vuruşta kur.",
        },
        {
          en: "Break it where the truth is uncomfortable.",
          tr: "Gerçeğin rahatsız ettiği yerde kır.",
        },
        {
          en: "Leave a pause after the break.",
          tr: "Kırılmadan sonra bir es ver.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What does 'clapping on autopilot' describe?",
          options: [
            "a machine in the hall",
            "cheering for an airline",
            "applause without attention",
          ],
          correctIndex: 2,
          hint: "Dinlemeden verilen tepki.",
        },
        {
          id: "t1-q2",
          prompt: "What is the pattern ultimately for?",
          options: [
            "filling the time allotted",
            "making its interruption audible",
            "helping the speaker's memory",
          ],
          correctIndex: 1,
          hint: "Son mesajı düşün.",
        },
        {
          id: "t1-q3",
          prompt: "Why will the room 'go cold'?",
          options: [
            "The speech has lasted too long.",
            "Somebody has opened a window.",
            "The line exposes an injustice.",
          ],
          correctIndex: 2,
          hint: "Sorulmayan anneleri düşün.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "Shouldn't there be a fourth line?",
          options: [
            "Fourth and fifth, if you're paying.",
            "Three and a break will hit harder.",
            "The line is busy, I'm afraid.",
          ],
          correctIndex: 1,
          hint: "Ölçüyü savun.",
        },
        {
          id: "t2-q2",
          prompt: "Where do I pause?",
          options: [
            "Straight after 'never asked'.",
            "Paws are for cats.",
            "At the services on the motorway.",
          ],
          correctIndex: 0,
          hint: "Yerini belirt.",
        },
        {
          id: "t2-q3",
          prompt: "They'll expect applause there.",
          options: [
            "Then let them have silence instead.",
            "Applause is spelt with two p's.",
            "They're expecting in June.",
          ],
          correctIndex: 0,
          hint: "Beklentiyi kırmayı öner.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["mothers", "The", "even", "asked", "were", "never"],
          answer: ["The", "mothers", "were", "never", "even", "asked"],
          hint: "Türkçesi: Annelere hiç sorulmadı bile.",
        },
        {
          id: "t3-q2",
          words: ["Break", "the", "pattern", "where", "hurts", "the", "truth"],
          answer: ["Break", "the", "pattern", "where", "the", "truth", "hurts"],
          hint: "Türkçesi: Gerçeğin acıttığı yerde kalıbı kır.",
        },
        {
          id: "t3-q3",
          words: ["long", "break", "after", "the", "Leave", "a", "pause"],
          answer: ["Leave", "a", "long", "pause", "after", "the", "break"],
          hint: "Türkçesi: Kırılmadan sonra uzun bir es ver.",
        },
      ],
    },
  },
  {
    id: "c2-writing-the-rejection-letter-as-craft",
    level: "C2",
    title: "Editöre ret mektubu",
    titleEn: "The rejection letter as craft",
    summary: "Learn how to reject the work and keep the writer.",
    summaryTr: "Bir eseri reddederken yazarını cesaretlendirmeyi öğren.",
    glossary: {
      apologise: "özür dilemek",
      brilliant: "parlak",
      clean: "net",
      crueller: "zalim",
      false: "sahte",
      form: "matbu",
      hope: "umut",
      letter: "mektup",
      line: "dize",
      plainly: "açıkça",
      poet: "şair",
      precisely: "tam olarak",
      superb: "muhteşem",
    },
    model: {
      contactName: "Journal Editor Wilhelmina",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "10:22",
          text: "I have to turn down a young poet who will plainly be brilliant. The form letter won't do.",
          textTr:
            "İleride parlayacağı belli genç bir şairi geri çevirmem gerekiyor. Matbu mektup olmaz.",
        },
        {
          id: "m2",
          sender: "me",
          time: "10:24",
          text: "What's wrong with the poems?",
          textTr: "Şiirlerin sorunu ne?",
        },
        {
          id: "m3",
          sender: "them",
          time: "10:26",
          text: "They apologise. Each has a superb last line, and then one more.",
          textTr:
            "Özür diliyorlar. Her birinin muhteşem bir son dizesi, ardından bir dizesi daha var.",
        },
        {
          id: "m4",
          sender: "me",
          time: "10:27",
          text: "Then tell her that, precisely, and that you read them all twice.",
          textTr:
            "O hâlde ona tam olarak bunu ve hepsini iki kez okuduğunu yaz.",
        },
        {
          id: "m5",
          sender: "them",
          time: "10:28",
          text: "Won't hope be crueller than a clean no?",
          textTr: "Umut, net bir hayırdan daha zalimce olmaz mı?",
        },
        {
          id: "m6",
          sender: "me",
          time: "10:30",
          text: "Only if it's false. 'Not these. Send me the next ones, and stop a line sooner.'",
          textTr:
            "Yalnızca sahteyse. 'Bunlar değil. Sonrakileri gönder ve bir dize önce dur.'",
        },
      ],
    },
    practice: {
      categorize: {
        id: "categorize-1",
        instruction: "Put the phrases in the correct groups.",
        instructionTr: "İfadeleri doğru gruplara yerleştir.",
        groups: [
          {
            id: "g1",
            title: "Worth writing",
            titleTr: "Yazmaya değer",
          },
          {
            id: "g2",
            title: "Empty courtesy",
            titleTr: "İçi boş nezaket",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "Send me the next ones.",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "We wish you every success.",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "Stop a line sooner.",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "I read them all twice.",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "It wasn't quite right for us.",
            groupIndex: 1,
          },
          {
            id: "p6",
            text: "We receive many submissions.",
            groupIndex: 1,
          },
        ],
        hint: "İçi boş nezaket her yazara gönderilebilir.",
      },
      tips: [
        {
          en: "Say no in the first two lines.",
          tr: "Hayırı ilk iki satırda söyle.",
        },
        {
          en: "Give one criticism the writer can use.",
          tr: "Yazarın kullanabileceği tek bir eleştiri ver.",
        },
        {
          en: "Invite only if you mean it.",
          tr: "Yalnızca gerçekten istiyorsan davet et.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What is wrong with the poems?",
          options: [
            "They copy an older poet's style.",
            "They are full of spelling errors.",
            "They go on after they have ended.",
          ],
          correctIndex: 2,
          hint: "Fazladan gelen dizeyi düşün.",
        },
        {
          id: "t1-q2",
          prompt: "What does 'the form letter won't do' mean?",
          options: [
            "The post office is closed.",
            "A standard reply isn't good enough.",
            "The poem has the wrong form.",
          ],
          correctIndex: 1,
          hint: "Matbu cevabın yetersizliği.",
        },
        {
          id: "t1-q3",
          prompt: "When is hope cruel, according to the chat?",
          options: [
            "when there is no truth behind it",
            "whenever it follows a refusal",
            "when it arrives by post",
          ],
          correctIndex: 0,
          hint: "Son mesajdaki koşula bak.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "Won't hope be crueller?",
          options: [
            "Cruel is a two-syllable word.",
            "Not if you truly want the next ones.",
            "Hope is my cousin's name.",
          ],
          correctIndex: 1,
          hint: "Koşulunu belirt.",
        },
        {
          id: "t2-q2",
          prompt: "What's the most useful thing to tell her?",
          options: [
            "That usefulness is relative.",
            "That her poems end twice.",
            "That paper comes from trees.",
          ],
          correctIndex: 1,
          hint: "Somut bir eleştiri ver.",
        },
        {
          id: "t2-q3",
          prompt: "Should I open with praise?",
          options: [
            "Open with the answer; then praise.",
            "Praise be, she's opened it.",
            "Open it with a paperknife.",
          ],
          correctIndex: 0,
          hint: "Sırayı öner.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["Stop", "next", "sooner", "time", "line", "one"],
          answer: ["Stop", "one", "line", "sooner", "next", "time"],
          hint: "Türkçesi: Bir dahaki sefere bir dize önce dur.",
        },
        {
          id: "t3-q2",
          words: ["no", "first", "Say", "the", "two", "in", "lines"],
          answer: ["Say", "no", "in", "the", "first", "two", "lines"],
          hint: "Türkçesi: Hayırı ilk iki satırda söyle.",
        },
        {
          id: "t3-q3",
          words: ["all", "poems", "twice", "your", "read", "I"],
          answer: ["I", "read", "all", "your", "poems", "twice"],
          hint: "Türkçesi: Bütün şiirlerini iki kez okudum.",
        },
      ],
    },
  },
  {
    id: "c2-writing-a-letter-to-be-opened-in-2126",
    level: "C2",
    title: "Gelecek kuşağa mektup",
    titleEn: "A letter to be opened in 2126",
    summary: "Learn how to write to a reader who doesn't exist yet.",
    summaryTr: "Bilmediğin bir okura, zamanın ötesine yazmayı öğren.",
    glossary: {
      capsule: "kapsül",
      care: "umursamak",
      embarrassed: "utandırmak",
      explains: "açıklamak",
      felt: "hissetmek",
      grief: "keder",
      holiday: "tatil",
      ice: "buz",
      museum: "müze",
      museums: "müze",
      smartphones: "akıllı telefon",
      survive: "hayatta kalmak",
    },
    model: {
      contactName: "Time Capsule Committee",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "09:03",
          text: "Our capsule letter explains smartphones for four pages. Will anyone in 2126 care?",
          textTr:
            "Kapsül mektubumuz dört sayfa akıllı telefon anlatıyor. 2126'da kimin umurunda olur?",
        },
        {
          id: "m2",
          sender: "me",
          time: "09:05",
          text: "They'll have museums for that. What won't survive in a museum?",
          textTr:
            "Bunun için müzeleri olacak. Müzede hayatta kalmayacak olan ne?",
        },
        {
          id: "m3",
          sender: "them",
          time: "09:07",
          text: "What we were embarrassed by, perhaps.",
          textTr: "Nelerden utandığımız belki.",
        },
        {
          id: "m4",
          sender: "me",
          time: "09:08",
          text: "Yes. 'We knew about the ice, and we went on holiday to look at it.'",
          textTr:
            "Evet. 'Buzdan haberimiz vardı ve onu görmek için tatile gittik.'",
        },
        {
          id: "m5",
          sender: "them",
          time: "09:09",
          text: "Good grief. Can one say that to one's great-grandchildren?",
          textTr:
            "Aman Tanrım. İnsan torunlarının çocuklarına bunu söyleyebilir mi?",
        },
        {
          id: "m6",
          sender: "me",
          time: "09:11",
          text: "One had better. They'll know what we did; only we can tell them what it felt like to know.",
          textTr:
            "Söylese iyi olur. Ne yaptığımızı bilecekler; bilmenin nasıl hissettirdiğini ise yalnızca biz anlatabiliriz.",
        },
      ],
    },
    practice: {
      categorize: {
        id: "categorize-1",
        instruction: "Put the phrases in the correct groups.",
        instructionTr: "İfadeleri doğru gruplara yerleştir.",
        groups: [
          {
            id: "g1",
            title: "The archive will keep",
            titleTr: "Arşivin saklayacağı",
          },
          {
            id: "g2",
            title: "Only we can tell",
            titleTr: "Yalnızca bizim anlatabileceğimiz",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "what we joked about at night",
            groupIndex: 1,
          },
          {
            id: "p2",
            text: "how it felt to know",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "the price of bread",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "what we were ashamed of",
            groupIndex: 1,
          },
          {
            id: "p5",
            text: "the election results",
            groupIndex: 0,
          },
          {
            id: "p6",
            text: "how a phone worked",
            groupIndex: 0,
          },
        ],
        hint: "Duygular ve utançlar istatistiklere geçmez.",
      },
      tips: [
        {
          en: "Assume they know the facts already.",
          tr: "Olguları zaten bildiklerini varsay.",
        },
        {
          en: "Confess rather than boast.",
          tr: "Övünmek yerine itiraf et.",
        },
        {
          en: "Ask them a question they can answer only to themselves.",
          tr: "Yalnızca kendilerine cevaplayabilecekleri bir soru sor.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "Why drop the pages on smartphones?",
          options: [
            "Future readers can learn that elsewhere.",
            "The capsule is too small for them.",
            "Smartphones are a secret.",
          ],
          correctIndex: 0,
          hint: "Müze yorumunu hatırla.",
        },
        {
          id: "t1-q2",
          prompt: "What does the ice sentence confess?",
          options: [
            "a love of winter sports",
            "knowledge without action",
            "ignorance of the climate",
          ],
          correctIndex: 1,
          hint: "Bilip de yapmamak.",
        },
        {
          id: "t1-q3",
          prompt: "What does 'one had better' mean here?",
          options: [
            "Somebody else did it better.",
            "It used to be better.",
            "It would be wise to do so.",
          ],
          correctIndex: 2,
          hint: "Güçlü bir tavsiye kalıbı.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "They won't care about our phones.",
          options: [
            "Care homes have phones, too.",
            "Their phones will be engaged.",
            "Then let's tell them what we feared.",
          ],
          correctIndex: 2,
          hint: "İnsani olana yönel.",
        },
        {
          id: "t2-q2",
          prompt: "Shouldn't we sound proud?",
          options: [
            "They'd trust us more if we confessed.",
            "Proud as a peacock in a capsule.",
            "Sound won't keep for a century.",
          ],
          correctIndex: 0,
          hint: "İtirafı savun.",
        },
        {
          id: "t2-q3",
          prompt: "How should it end?",
          options: [
            "With a question we can't hear answered.",
            "It ended in 2126, apparently.",
            "With a stamp and a return address.",
          ],
          correctIndex: 0,
          hint: "Etkili bir son öner.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["knew", "melting", "ice", "about", "the", "We"],
          answer: ["We", "knew", "about", "the", "melting", "ice"],
          hint: "Türkçesi: Eriyen buzdan haberimiz vardı.",
        },
        {
          id: "t3-q2",
          words: ["already", "Assume", "know", "facts", "the", "they"],
          answer: ["Assume", "they", "already", "know", "the", "facts"],
          hint: "Türkçesi: Olguları zaten bildiklerini varsay.",
        },
        {
          id: "t3-q3",
          words: ["we", "tell", "can", "it", "felt", "how", "Only", "them"],
          answer: ["Only", "we", "can", "tell", "them", "how", "it", "felt"],
          hint: "Türkçesi: Nasıl hissettirdiğini onlara yalnızca biz anlatabiliriz.",
        },
      ],
    },
  },
];
