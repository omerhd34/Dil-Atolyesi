import type { WritingSection } from "@/data/writings/types";

export const c1WritingSections: WritingSection[] = [
  {
    id: "c1-writing-hedging-an-academic-claim",
    level: "C1",
    title: "İddiayı yumuşatmak",
    titleEn: "Hedging an academic claim",
    summary: "Learn how to match the strength of a claim to its evidence.",
    summaryTr: "Akademik bir iddiayı kanıtın gücüne göre ayarlamayı öğren.",
    glossary: {
      abstract: "özet",
      appears: "görünmek",
      associated: "ilişkilendirmek",
      claim: "iddia",
      claiming: "iddia",
      correlation: "ilişki, korelasyon",
      data: "veri",
      evidence: "kanıt",
      firm: "sağlam, kesin",
      hedge: "iddiayı yumuşatmak",
      insomnia: "uykusuzluk",
      sample: "örneklem",
      strictly: "tam olarak",
    },
    model: {
      contactName: "Supervisor Dr Adler",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "14:27",
          text: "Your abstract states that screen time causes insomnia. Does your data really show that?",
          textTr:
            "Özetinde ekran süresinin uykusuzluğa yol açtığını yazıyorsun. Verilerin bunu gerçekten gösteriyor mu?",
        },
        {
          id: "m2",
          sender: "me",
          time: "14:28",
          text: "Not strictly. It shows a correlation in a sample of ninety students.",
          textTr:
            "Tam olarak değil. Doksan öğrencilik bir örneklemde bir ilişki gösteriyor.",
        },
        {
          id: "m3",
          sender: "them",
          time: "14:29",
          text: "Then the verb is doing work the evidence can't support.",
          textTr: "O hâlde fiil, kanıtın taşıyamayacağı bir yük taşıyor.",
        },
        {
          id: "m4",
          sender: "me",
          time: "14:30",
          text: "I could say that heavy screen use appears to be associated with poorer sleep.",
          textTr:
            "Yoğun ekran kullanımının daha kötü uykuyla ilişkili göründüğünü söyleyebilirim.",
        },
        {
          id: "m5",
          sender: "them",
          time: "14:32",
          text: "Better. But don't hedge so much that you end up claiming nothing.",
          textTr:
            "Daha iyi. Ama hiçbir şey iddia etmeyecek kadar da yumuşatma.",
        },
        {
          id: "m6",
          sender: "me",
          time: "14:33",
          text: "Fair point. One hedge per claim, then, and firm language where the data is firm.",
          textTr:
            "Haklısınız. O zaman iddia başına bir yumuşatma, verinin sağlam olduğu yerde de kesin dil.",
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
            title: "Cautious claims",
            titleTr: "Temkinli iddialar",
          },
          {
            id: "g2",
            title: "Overstated claims",
            titleTr: "Abartılı iddialar",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "The results suggest a link.",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "Screens destroy sleep.",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "Sleep appears to be affected.",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "This may be due to stress.",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "The cause is undoubtedly stress.",
            groupIndex: 1,
          },
          {
            id: "p6",
            text: "This proves the theory.",
            groupIndex: 1,
          },
        ],
        hint: "Suggest, may ve appear iddiayı yumuşatır.",
      },
      tips: [
        {
          en: "Distinguish correlation from cause.",
          tr: "İlişkiyi nedensellikten ayır.",
        },
        {
          en: "Use one hedge per claim, not three.",
          tr: "Her iddiada üç değil, tek yumuşatma kullan.",
        },
        {
          en: "State limits such as sample size openly.",
          tr: "Örneklem büyüklüğü gibi sınırları açıkça belirt.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "Which verb claims the least?",
          options: ["demonstrates", "proves", "suggests"],
          correctIndex: 2,
          hint: "Kesinliği en düşük fiili seç.",
        },
        {
          id: "t1-q2",
          prompt: "What is wrong with 'It may possibly perhaps be'?",
          options: [
            "It hedges the same claim too often.",
            "It is far too certain.",
            "It uses the wrong tense.",
          ],
          correctIndex: 0,
          hint: "Tek iddiada kaç yumuşatma olduğunu say.",
        },
        {
          id: "t1-q3",
          prompt: "What does a 'correlation' tell us?",
          options: [
            "One thing causes another.",
            "Two things vary together.",
            "Two things are identical.",
          ],
          correctIndex: 1,
          hint: "Nedensellik anlamına gelmez.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "Does your data prove this?",
          options: [
            "I proved it at the weekend.",
            "Yes, the data was very kind.",
            "No, it merely points in that direction.",
          ],
          correctIndex: 2,
          hint: "Kanıtın sınırını dürüstçe belirt.",
        },
        {
          id: "t2-q2",
          prompt: "This paragraph is so vague.",
          options: [
            "I'll add another perhaps.",
            "Vague is a fashion magazine.",
            "I'll cut the extra hedges.",
          ],
          correctIndex: 2,
          hint: "Aşırı yumuşatmayı düzelt.",
        },
        {
          id: "t2-q3",
          prompt: "How large was the sample?",
          options: [
            "Larger than life, really.",
            "Only ninety students, which I'll acknowledge.",
            "It was a free sample.",
          ],
          correctIndex: 1,
          hint: "Sınırlılığı kabul et.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["suggest", "a", "possible", "results", "The", "link"],
          answer: ["The", "results", "suggest", "a", "possible", "link"],
          hint: "Türkçesi: Sonuçlar olası bir bağlantıya işaret ediyor.",
        },
        {
          id: "t3-q2",
          words: ["appears", "affect", "Heavy", "use", "sleep", "to"],
          answer: ["Heavy", "use", "appears", "to", "affect", "sleep"],
          hint: "Türkçesi: Yoğun kullanım uykuyu etkiliyor gibi görünüyor.",
        },
        {
          id: "t3-q3",
          words: ["The", "such", "claim", "a", "support", "cannot", "evidence"],
          answer: [
            "The",
            "evidence",
            "cannot",
            "support",
            "such",
            "a",
            "claim",
          ],
          hint: "Türkçesi: Kanıtlar böyle bir iddiayı destekleyemez.",
        },
      ],
    },
  },
  {
    id: "c1-writing-briefing-a-busy-executive",
    level: "C1",
    title: "Yöneticiye özet not",
    titleEn: "Briefing a busy executive",
    summary: "Learn how to write a briefing that leads to a decision.",
    summaryTr:
      "Karmaşık bir konuyu karar vermeye uygun biçimde özetlemeyi öğren.",
    glossary: {
      annex: "ek",
      approve: "onaylamak",
      background: "arka plan",
      contractor: "yüklenici",
      deadline: "son tarih",
      defend: "savunmak",
      memo: "not",
      minister: "bakan",
      precisely: "aynen",
      repair: "onarım",
      risk: "risk",
      withdraws: "çekilmek",
    },
    model: {
      contactName: "Chief of Staff",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "08:07",
          text: "The minister has ninety seconds for your four-page memo. What does she read first?",
          textTr:
            "Bakanın dört sayfalık notun için doksan saniyesi var. Önce neyi okuyacak?",
        },
        {
          id: "m2",
          sender: "me",
          time: "08:09",
          text: "At the moment, the background. I suppose that's the problem.",
          textTr: "Şu anda arka planı. Sanırım sorun da bu.",
        },
        {
          id: "m3",
          sender: "them",
          time: "08:10",
          text: "Precisely. She needs the decision, the deadline and the risk, in that order.",
          textTr: "Aynen öyle. Ona sırasıyla karar, son tarih ve risk lazım.",
        },
        {
          id: "m4",
          sender: "me",
          time: "08:12",
          text: "So: Approve the bridge repair by Friday, or the contractor withdraws and costs double.",
          textTr:
            "Yani: Köprü onarımını cumaya kadar onaylayın, yoksa yüklenici çekilir ve maliyet ikiye katlanır.",
        },
        {
          id: "m5",
          sender: "them",
          time: "08:14",
          text: "Now I'm awake. Where do the four pages go?",
          textTr: "İşte şimdi uyandım. Peki dört sayfa nereye gidecek?",
        },
        {
          id: "m6",
          sender: "me",
          time: "08:16",
          text: "Into an annex, for whoever has to defend the decision afterwards.",
          textTr: "Kararı sonradan savunmak zorunda kalacak kişi için bir eke.",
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
            title: "Top of the memo",
            titleTr: "Notun başı",
          },
          {
            id: "g2",
            title: "The annex",
            titleTr: "Ek bölüm",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "the cost of inaction",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "the project's history",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "technical drawings",
            groupIndex: 1,
          },
          {
            id: "p4",
            text: "the deadline",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "full budget tables",
            groupIndex: 1,
          },
          {
            id: "p6",
            text: "the decision required",
            groupIndex: 0,
          },
        ],
        hint: "Karar için hemen gerekenler başa yazılır.",
      },
      tips: [
        {
          en: "Lead with the decision, not the story.",
          tr: "Hikâyeyle değil, kararla başla.",
        },
        {
          en: "Spell out the cost of doing nothing.",
          tr: "Hiçbir şey yapmamanın bedelini açıkça yaz.",
        },
        {
          en: "Recommend one option and say why.",
          tr: "Bir seçeneği öner ve nedenini belirt.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What is an 'annex' here?",
          options: [
            "a short summary",
            "a new wing of a building",
            "extra material at the end",
          ],
          correctIndex: 2,
          hint: "Ayrıntılı belgelerin konduğu yer.",
        },
        {
          id: "t1-q2",
          prompt: "What does 'the cost of inaction' mean?",
          options: [
            "the salary of the minister",
            "the price of the repair",
            "what happens if nothing is done",
          ],
          correctIndex: 2,
          hint: "Harekete geçmemenin sonucu.",
        },
        {
          id: "t1-q3",
          prompt: "Which opening suits a busy reader?",
          options: [
            "There are many views on bridges.",
            "The bridge was built in 1911.",
            "Approve the repair by Friday.",
          ],
          correctIndex: 2,
          hint: "Kararı hemen isteyen cümle.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "What do you need from the minister?",
          options: [
            "Her approval by Friday.",
            "She needed a minute.",
            "A photograph with the minister.",
          ],
          correctIndex: 0,
          hint: "İstenen kararı söyle.",
        },
        {
          id: "t2-q2",
          prompt: "What if we do nothing?",
          options: [
            "Then nothing rhymes.",
            "Nothing is what we did.",
            "The cost will roughly double.",
          ],
          correctIndex: 2,
          hint: "Eylemsizliğin bedelini yaz.",
        },
        {
          id: "t2-q3",
          prompt: "The history is fascinating, though.",
          options: [
            "It is, so it belongs in the annex.",
            "History never repeats itself on Fridays.",
            "Then let's cut the decision.",
          ],
          correctIndex: 0,
          hint: "Bilgiyi uygun yere taşı.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["the", "decision", "with", "she", "make", "Lead", "must"],
          answer: ["Lead", "with", "the", "decision", "she", "must", "make"],
          hint: "Türkçesi: Vermesi gereken kararla başla.",
        },
        {
          id: "t3-q2",
          words: ["would", "cost", "double", "Doing", "the", "nothing"],
          answer: ["Doing", "nothing", "would", "double", "the", "cost"],
          hint: "Türkçesi: Hiçbir şey yapmamak maliyeti ikiye katlar.",
        },
        {
          id: "t3-q3",
          words: ["belongs", "in", "the", "background", "annex", "The"],
          answer: ["The", "background", "belongs", "in", "the", "annex"],
          hint: "Türkçesi: Arka plan ek bölüme aittir.",
        },
      ],
    },
  },
  {
    id: "c1-writing-opening-an-opinion-piece",
    level: "C1",
    title: "Köşe yazısı girişi",
    titleEn: "Opening an opinion piece",
    summary: "Learn how to hook a reader in an opinion column.",
    summaryTr: "Okuru ilk cümlede yakalayan köşe yazısı yazmayı öğren.",
    glossary: {
      anger: "öfke",
      apologised: "özür dilemek",
      authoritative: "yetkin",
      column: "köşe yazısı",
      concede: "kabul etmek",
      definition: "tanım",
      margins: "kâr oranı",
      object: "itiraz etmek",
      sceptical: "şüpheci",
      tipping: "bahşiş vermek",
      wages: "maaş",
      waiter: "garson",
    },
    model: {
      contactName: "Opinion Editor",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "17:03",
          text: "Your column on tipping opens with a dictionary definition. I nearly stopped there.",
          textTr:
            "Bahşiş hakkındaki yazın sözlük tanımıyla başlıyor. Neredeyse orada bırakıyordum.",
        },
        {
          id: "m2",
          sender: "me",
          time: "17:05",
          text: "I wanted to sound authoritative.",
          textTr: "Yetkin görünmek istedim.",
        },
        {
          id: "m3",
          sender: "them",
          time: "17:07",
          text: "You sounded like homework. Where did your anger actually begin?",
          textTr: "Ödev gibi olmuş. Öfken gerçekte nerede başladı?",
        },
        {
          id: "m4",
          sender: "me",
          time: "17:09",
          text: "With a waiter who apologised to me for his own wages.",
          textTr: "Kendi maaşı için benden özür dileyen bir garsonla.",
        },
        {
          id: "m5",
          sender: "them",
          time: "17:11",
          text: "There's your first line. Now, what would a sceptical restaurant owner object to?",
          textTr:
            "İşte ilk cümlen. Peki şüpheci bir restoran sahibi neye itiraz ederdi?",
        },
        {
          id: "m6",
          sender: "me",
          time: "17:12",
          text: "That margins are thin. I'll concede it early, then show who pays for it.",
          textTr:
            "Kâr oranlarının düşük olmasına. Bunu baştan kabul edip bedelini kimin ödediğini göstereceğim.",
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
            title: "Hooks",
            titleTr: "Okuru yakalayan girişler",
          },
          {
            id: "g2",
            title: "Openings to avoid",
            titleTr: "Kaçınılacak girişler",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "I have never tipped a surgeon.",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "The dictionary defines tipping as...",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "Tipping is a controversial topic.",
            groupIndex: 1,
          },
          {
            id: "p4",
            text: "Since the dawn of time...",
            groupIndex: 1,
          },
          {
            id: "p5",
            text: "The bill came with a confession.",
            groupIndex: 0,
          },
          {
            id: "p6",
            text: "A waiter apologised for his wages.",
            groupIndex: 0,
          },
        ],
        hint: "Kaçınılacak girişler her konuya uyarlanabilecek kalıplardır.",
      },
      tips: [
        {
          en: "Start where your own interest started.",
          tr: "Kendi ilginin başladığı yerden başla.",
        },
        {
          en: "Concede the best counterargument early.",
          tr: "En iyi karşı savı baştan kabul et.",
        },
        {
          en: "Make a claim someone could disagree with.",
          tr: "Birinin karşı çıkabileceği bir iddia öne sür.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What does 'concede' mean?",
          options: [
            "hide a weakness",
            "change the subject",
            "admit that a point is valid",
          ],
          correctIndex: 2,
          hint: "Karşı savı kabul etmek.",
        },
        {
          id: "t1-q2",
          prompt: "Why does the dictionary opening fail?",
          options: [
            "It is too emotional.",
            "It contains wrong definitions.",
            "It delays the writer's own point.",
          ],
          correctIndex: 2,
          hint: "Okuru bekletmesiyle ilgilidir.",
        },
        {
          id: "t1-q3",
          prompt: "What does 'margins are thin' mean?",
          options: [
            "portions are light",
            "the paper is narrow",
            "profits are small",
          ],
          correctIndex: 2,
          hint: "Restoran sahibinin itirazını düşün.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "Where did this column begin for you?",
          options: [
            "At the top of page three.",
            "With a waiter's awkward apology.",
            "It began to rain.",
          ],
          correctIndex: 1,
          hint: "Kişisel çıkış noktasını belirt.",
        },
        {
          id: "t2-q2",
          prompt: "Restaurant margins are thin.",
          options: [
            "So is the soup.",
            "Then use thicker paper.",
            "True, but why should staff pay for that?",
          ],
          correctIndex: 2,
          hint: "Kabul et ve savını sürdür.",
        },
        {
          id: "t2-q3",
          prompt: "Isn't your claim a bit strong?",
          options: [
            "I'd rather be argued with than ignored.",
            "I lift weights on Mondays.",
            "Yes, I agree with everyone.",
          ],
          correctIndex: 0,
          hint: "Tartışmaya açık bir görüşü savun.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["where", "anger", "your", "began", "Begin", "own"],
          answer: ["Begin", "where", "your", "own", "anger", "began"],
          hint: "Türkçesi: Kendi öfkenin başladığı yerden başla.",
        },
        {
          id: "t3-q2",
          words: ["Concede", "early", "strongest", "on", "the", "objection"],
          answer: ["Concede", "the", "strongest", "objection", "early", "on"],
          hint: "Türkçesi: En güçlü itirazı baştan kabul et.",
        },
        {
          id: "t3-q3",
          words: ["waiter", "apologised", "for", "The", "wages", "own", "his"],
          answer: ["The", "waiter", "apologised", "for", "his", "own", "wages"],
          hint: "Türkçesi: Garson kendi maaşı için özür diledi.",
        },
      ],
    },
  },
  {
    id: "c1-writing-refusing-a-senior-colleague",
    level: "C1",
    title: "Üst makama hayır demek",
    titleEn: "Refusing a senior colleague",
    summary: "Learn how to say no to someone senior, tactfully and firmly.",
    summaryTr: "Üstüne nazik ama kesin biçimde hayır demeyi öğren.",
    glossary: {
      archive: "arşiv",
      audit: "denetim",
      delaying: "geciktirmek",
      doubt: "şüphe etmek",
      drop: "bırakmak",
      explain: "açıklamak",
      postpone: "ertelemek",
      squeeze: "sıkıştırmak",
      stand: "durumda olmak",
      suggest: "önermek",
      surely: "herhâlde",
      urgent: "acil",
      willing: "razı",
    },
    model: {
      contactName: "Director Hale",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "14:19",
          text: "I'd like your team to take over the archive project as well. It shouldn't take long.",
          textTr:
            "Ekibinin arşiv projesini de devralmasını istiyorum. Uzun sürmez.",
        },
        {
          id: "m2",
          sender: "me",
          time: "14:21",
          text: "I can see why it's urgent. As things stand, though, we'd have to drop something else.",
          textTr:
            "Neden acil olduğunu anlıyorum. Ancak mevcut durumda başka bir şeyi bırakmamız gerekir.",
        },
        {
          id: "m3",
          sender: "them",
          time: "14:22",
          text: "Surely you can squeeze it in?",
          textTr: "Araya sıkıştırabilirsiniz herhâlde?",
        },
        {
          id: "m4",
          sender: "me",
          time: "14:23",
          text: "Not without delaying the audit, which I doubt either of us would want to explain.",
          textTr:
            "Denetimi geciktirmeden olmaz, ki bunu ikimizin de açıklamak isteyeceğini sanmıyorum.",
        },
        {
          id: "m5",
          sender: "them",
          time: "14:25",
          text: "Hmm. What would you suggest?",
          textTr: "Hımm. Ne önerirsin?",
        },
        {
          id: "m6",
          sender: "me",
          time: "14:26",
          text: "We could begin in June, or start now if you'd be willing to postpone the audit.",
          textTr:
            "Haziranda başlayabiliriz ya da denetimi ertelemeye razıysanız şimdi başlarız.",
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
            title: "Firm but tactful",
            titleTr: "Kesin ama nazik",
          },
          {
            id: "g2",
            title: "Too blunt",
            titleTr: "Fazla sert",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "Not without delaying the audit.",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "As things stand, we can't.",
            groupIndex: 0,
          },
          {
            id: "p3",
            text: "We could begin in June.",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "Find somebody else.",
            groupIndex: 1,
          },
          {
            id: "p5",
            text: "You clearly don't understand.",
            groupIndex: 1,
          },
          {
            id: "p6",
            text: "That's not my problem.",
            groupIndex: 1,
          },
        ],
        hint: "Sert ifadeler kişiyi hedef alır, seçenek sunmaz.",
      },
      tips: [
        {
          en: "Make the trade-off visible.",
          tr: "Neyden vazgeçileceğini görünür kıl.",
        },
        {
          en: "Offer choices instead of excuses.",
          tr: "Bahane yerine seçenek sun.",
        },
        {
          en: "Let the senior person decide the priority.",
          tr: "Önceliğe üst düzeydeki kişi karar versin.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What is a 'trade-off'?",
          options: [
            "giving up one thing for another",
            "an exchange of insults",
            "a sale of old goods",
          ],
          correctIndex: 0,
          hint: "Denetim ile arşiv arasındaki seçim.",
        },
        {
          id: "t1-q2",
          prompt: "What does 'squeeze it in' mean?",
          options: ["press it by hand", "make it smaller", "find time for it"],
          correctIndex: 2,
          hint: "Yoğun programa bir iş eklemek.",
        },
        {
          id: "t1-q3",
          prompt: "Why is offering June effective?",
          options: [
            "It is a no that sounds like a plan.",
            "It makes the project cheaper.",
            "It proves the director wrong.",
          ],
          correctIndex: 0,
          hint: "Reddederken seçenek sunar.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "It shouldn't take long.",
          options: [
            "Then why are you still here?",
            "It's about two metres long.",
            "Even so, something else would have to wait.",
          ],
          correctIndex: 2,
          hint: "Gerçek bedeli nazikçe göster.",
        },
        {
          id: "t2-q2",
          prompt: "What would you suggest?",
          options: [
            "I suggest you did it.",
            "Starting in June, once the audit is done.",
            "Suggestions are in the box.",
          ],
          correctIndex: 1,
          hint: "Somut bir seçenek sun.",
        },
        {
          id: "t2-q3",
          prompt: "This is a priority for the board.",
          options: [
            "It's not a priority for me.",
            "The board is made of wood.",
            "Then which project should we pause?",
          ],
          correctIndex: 2,
          hint: "Kararı üstüne bırak.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["have", "to", "something", "drop", "else", "would", "We"],
          answer: ["We", "would", "have", "to", "drop", "something", "else"],
          hint: "Türkçesi: Başka bir şeyi bırakmamız gerekir.",
        },
        {
          id: "t3-q2",
          words: ["in", "could", "begin", "project", "the", "We", "June"],
          answer: ["We", "could", "begin", "the", "project", "in", "June"],
          hint: "Türkçesi: Projeye haziranda başlayabiliriz.",
        },
        {
          id: "t3-q3",
          words: ["is", "why", "I", "urgent", "can", "it", "see"],
          answer: ["I", "can", "see", "why", "it", "is", "urgent"],
          hint: "Türkçesi: Neden acil olduğunu anlıyorum.",
        },
      ],
    },
  },
  {
    id: "c1-writing-a-letter-of-condolence",
    level: "C1",
    title: "Taziye mektubu",
    titleEn: "A letter of condolence",
    summary: "Learn how to write to someone who is grieving.",
    summaryTr: "Kaybı olan birine klişeye düşmeden yazmayı öğren.",
    glossary: {
      card: "kart",
      grand: "büyük, gösterişli",
      heals: "iyileştirmek",
      memory: "anı",
      "needn't": "gerek yok",
      phrase: "ifade",
      pretended: "gibi davranmak",
      remember: "hatırlamak",
      repaired: "tamir etmek",
      ring: "telefonla aramak",
      worth: "değerinde",
    },
    model: {
      contactName: "Friend Ingrid",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "me",
          time: "12:54",
          text: "Matteo's father died on Sunday. Everything I write sounds like a card from a shop.",
          textTr:
            "Matteo'nun babası pazar günü vefat etti. Yazdığım her şey hazır kart gibi duruyor.",
        },
        {
          id: "m2",
          sender: "them",
          time: "12:56",
          text: "What do you remember about his father?",
          textTr: "Babasıyla ilgili ne hatırlıyorsun?",
        },
        {
          id: "m3",
          sender: "me",
          time: "12:57",
          text: "He repaired my bicycle once and pretended it had never been broken.",
          textTr:
            "Bir keresinde bisikletimi tamir etmiş, hiç bozulmamış gibi davranmıştı.",
        },
        {
          id: "m4",
          sender: "them",
          time: "12:59",
          text: "Write that. A small memory is worth more than any grand phrase.",
          textTr: "Bunu yaz. Küçük bir anı, büyük sözlerden daha değerlidir.",
        },
        {
          id: "m5",
          sender: "me",
          time: "13:01",
          text: "Should I say that time heals?",
          textTr: "Zaman her şeyin ilacıdır diyeyim mi?",
        },
        {
          id: "m6",
          sender: "them",
          time: "13:03",
          text: "I wouldn't. Say you'll ring on Thursday, and that he needn't answer.",
          textTr:
            "Ben demezdim. Perşembe arayacağını ve açmak zorunda olmadığını yaz.",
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
            title: "Comforting",
            titleTr: "Teselli eden",
          },
          {
            id: "g2",
            title: "Best avoided",
            titleTr: "Kaçınılması gereken",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "Time heals everything.",
            groupIndex: 1,
          },
          {
            id: "p2",
            text: "He once repaired my bicycle.",
            groupIndex: 0,
          },
          {
            id: "p3",
            text: "I know exactly how you feel.",
            groupIndex: 1,
          },
          {
            id: "p4",
            text: "At least he lived a long life.",
            groupIndex: 1,
          },
          {
            id: "p5",
            text: "There's no need to reply.",
            groupIndex: 0,
          },
          {
            id: "p6",
            text: "I'll ring on Thursday.",
            groupIndex: 0,
          },
        ],
        hint: "Kaçınılacak sözler acıyı küçültür.",
      },
      tips: [
        {
          en: "Use the name of the person who died.",
          tr: "Vefat eden kişinin adını kullan.",
        },
        {
          en: "Offer something definite, not anything you need.",
          tr: "Ne lazımsa demek yerine belirli bir şey öner.",
        },
        {
          en: "Release the reader from having to reply.",
          tr: "Okuru cevap verme yükünden kurtar.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "Why avoid 'At least...'?",
          options: [
            "It is grammatically weak.",
            "It is far too formal.",
            "It seems to measure the loss.",
          ],
          correctIndex: 2,
          hint: "Acıyı küçültmesiyle ilgilidir.",
        },
        {
          id: "t1-q2",
          prompt: "What does 'he needn't answer' mean?",
          options: [
            "He is forbidden to answer.",
            "He will not answer.",
            "He isn't obliged to answer.",
          ],
          correctIndex: 2,
          hint: "Needn't gerekli olmadığını bildirir.",
        },
        {
          id: "t1-q3",
          prompt: "Which offer is the most useful?",
          options: [
            "I'll bring dinner on Thursday.",
            "Let me know if you need anything.",
            "I'm always around somewhere.",
          ],
          correctIndex: 0,
          hint: "Belirli bir gün ve eylem içereni seç.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "Everything I write sounds false.",
          options: [
            "Start with one thing you remember.",
            "Then sound it out loudly.",
            "False friends are difficult.",
          ],
          correctIndex: 0,
          hint: "Somut bir başlangıç öner.",
        },
        {
          id: "t2-q2",
          prompt: "Should I say I know how he feels?",
          options: [
            "Yes, feelings are all the same.",
            "Better to say you're thinking of him.",
            "He feels it with his hands.",
          ],
          correctIndex: 1,
          hint: "Acıyı sahiplenmeyen bir seçenek ver.",
        },
        {
          id: "t2-q3",
          prompt: "What if he doesn't reply?",
          options: [
            "Then reply for him.",
            "Write again in capitals.",
            "Tell him that he needn't.",
          ],
          correctIndex: 2,
          hint: "Okuru yükten kurtar.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["lot", "a", "is", "small", "A", "worth", "memory"],
          answer: ["A", "small", "memory", "is", "worth", "a", "lot"],
          hint: "Türkçesi: Küçük bir anı çok değerlidir.",
        },
        {
          id: "t3-q2",
          words: ["There", "need", "is", "reply", "to", "no"],
          answer: ["There", "is", "no", "need", "to", "reply"],
          hint: "Türkçesi: Cevap vermene gerek yok.",
        },
        {
          id: "t3-q3",
          words: ["once", "my", "old", "He", "repaired", "bicycle"],
          answer: ["He", "once", "repaired", "my", "old", "bicycle"],
          hint: "Türkçesi: Bir keresinde eski bisikletimi tamir etmişti.",
        },
      ],
    },
  },
  {
    id: "c1-writing-writing-a-grant-proposal",
    level: "C1",
    title: "Hibe başvurusu",
    titleEn: "Writing a grant proposal",
    summary: "Learn how to persuade a funder with measurable aims.",
    summaryTr: "Fon kuruluşunu ölçülebilir hedeflerle ikna etmeyi öğren.",
    glossary: {
      awareness: "farkındalık",
      detergents: "deterjan",
      households: "hane",
      pledged: "söz vermek",
      pollution: "kirlilik",
      promises: "vadetmek",
      proposal: "teklif",
      refills: "dolum ürünü",
      residents: "sakin",
      scheme: "proje",
      succeeded: "başarmak",
      sustain: "sürdürmek",
      trust: "güvenmek",
    },
    model: {
      contactName: "Foundation Reviewer",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "13:43",
          text: "Your proposal promises to raise awareness of river pollution. How would we know you'd succeeded?",
          textTr:
            "Teklifiniz nehir kirliliği konusunda farkındalık yaratmayı vadediyor. Başardığınızı nasıl anlarız?",
        },
        {
          id: "m2",
          sender: "me",
          time: "13:44",
          text: "That's fair. We could count how many households switch to safe detergents.",
          textTr:
            "Haklısınız. Kaç hanenin güvenli deterjana geçtiğini sayabiliriz.",
        },
        {
          id: "m3",
          sender: "them",
          time: "13:45",
          text: "Much better. And why should this be your job rather than the city's?",
          textTr:
            "Çok daha iyi. Peki bu neden şehrin değil de sizin işiniz olsun?",
        },
        {
          id: "m4",
          sender: "me",
          time: "13:46",
          text: "Residents already trust us; we've run their weekly clean-ups for six years.",
          textTr:
            "Mahalleli bize zaten güveniyor; altı yıldır haftalık temizliklerini düzenliyoruz.",
        },
        {
          id: "m5",
          sender: "them",
          time: "13:48",
          text: "What happens when our money runs out?",
          textTr: "Paramız bitince ne olacak?",
        },
        {
          id: "m6",
          sender: "me",
          time: "13:49",
          text: "Local shops have pledged to stock the refills, so the scheme should sustain itself.",
          textTr:
            "Yerel dükkânlar dolum ürünlerini satma sözü verdi, yani proje kendini sürdürebilmeli.",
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
            title: "Measurable aims",
            titleTr: "Ölçülebilir hedefler",
          },
          {
            id: "g2",
            title: "Vague aims",
            titleTr: "Belirsiz hedefler",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "We hope to inspire people.",
            groupIndex: 1,
          },
          {
            id: "p2",
            text: "400 homes will switch by May.",
            groupIndex: 0,
          },
          {
            id: "p3",
            text: "Pollution will fall by a tenth.",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "We will train twelve volunteers.",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "We will raise awareness.",
            groupIndex: 1,
          },
          {
            id: "p6",
            text: "The river will feel loved.",
            groupIndex: 1,
          },
        ],
        hint: "Ölçülebilir hedeflerde sayı veya oran bulunur.",
      },
      tips: [
        {
          en: "Say how success will be measured.",
          tr: "Başarının nasıl ölçüleceğini belirt.",
        },
        {
          en: "Prove that you are the right team.",
          tr: "Doğru ekip olduğunuzu kanıtla.",
        },
        {
          en: "Explain what survives after the funding.",
          tr: "Fon bitince neyin süreceğini açıkla.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What does 'pledge' mean?",
          options: ["borrow money", "promise formally", "refuse politely"],
          correctIndex: 1,
          hint: "Dükkânların verdiği söz.",
        },
        {
          id: "t1-q2",
          prompt: "What does 'sustain itself' mean?",
          options: [
            "repeat every year",
            "continue without outside help",
            "grow far too quickly",
          ],
          correctIndex: 1,
          hint: "Fon bittikten sonrasını düşün.",
        },
        {
          id: "t1-q3",
          prompt: "What is wrong with 'raise awareness' as an aim?",
          options: [
            "It is against the law.",
            "It is hard to measure.",
            "It costs too much.",
          ],
          correctIndex: 1,
          hint: "Değerlendirmenin ilk sorusuna bak.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "How will you measure success?",
          options: [
            "By counting homes that switch.",
            "Success is a long ruler.",
            "With great pleasure.",
          ],
          correctIndex: 0,
          hint: "Ölçüt belirt.",
        },
        {
          id: "t2-q2",
          prompt: "Why your team?",
          options: [
            "Because we'd like the money.",
            "My team lost on Saturday.",
            "We've worked there for six years.",
          ],
          correctIndex: 2,
          hint: "Güvenilirliği kanıtla.",
        },
        {
          id: "t2-q3",
          prompt: "What happens when the funding ends?",
          options: [
            "The end is on page nine.",
            "Local shops will keep it going.",
            "We'll have a farewell party.",
          ],
          correctIndex: 1,
          hint: "Sürdürülebilirliği göster.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["measured", "how", "will", "Say", "success", "be"],
          answer: ["Say", "how", "success", "will", "be", "measured"],
          hint: "Türkçesi: Başarının nasıl ölçüleceğini söyle.",
        },
        {
          id: "t3-q2",
          words: ["our", "Local", "already", "trust", "residents", "team"],
          answer: ["Local", "residents", "already", "trust", "our", "team"],
          hint: "Türkçesi: Mahalle sakinleri ekibimize zaten güveniyor.",
        },
        {
          id: "t3-q3",
          words: [
            "scheme",
            "sustain",
            "itself",
            "able",
            "to",
            "The",
            "should",
            "be",
          ],
          answer: [
            "The",
            "scheme",
            "should",
            "be",
            "able",
            "to",
            "sustain",
            "itself",
          ],
          hint: "Türkçesi: Proje kendini sürdürebilmeli.",
        },
      ],
    },
  },
  {
    id: "c1-writing-responding-to-a-harsh-review",
    level: "C1",
    title: "Hakem raporuna yanıt",
    titleEn: "Responding to a harsh review",
    summary: "Learn how to answer tough peer review constructively.",
    summaryTr: "Sert bir hakem eleştirisine ölçülü yanıt vermeyi öğren.",
    glossary: {
      buried: "gömmek",
      cite: "atıf yapmak",
      control: "kontrol",
      courteously: "kibarca",
      drawer: "çekmece",
      fierce: "sert",
      flaw: "kusur",
      insult: "hakaret",
      method: "yöntem",
      naive: "safça",
      quote: "alıntılamak",
      relevant: "ilgili",
      reviewer: "hakem",
      scope: "kapsam",
    },
    model: {
      contactName: "Co-author Wei",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "08:03",
          text: "Reviewer two calls our method naive. I've drafted a rather fierce reply.",
          textTr:
            "İkinci hakem yöntemimize safça demiş. Epey sert bir cevap yazdım.",
        },
        {
          id: "m2",
          sender: "me",
          time: "08:05",
          text: "Keep it in a drawer. Buried under the insult, he has actually found a flaw.",
          textTr:
            "Onu çekmecede tut. Hakaretin altında aslında bir kusur bulmuş.",
        },
        {
          id: "m3",
          sender: "them",
          time: "08:07",
          text: "You mean the missing control group?",
          textTr: "Eksik kontrol grubunu mu kastediyorsun?",
        },
        {
          id: "m4",
          sender: "me",
          time: "08:09",
          text: "Yes. We thank him, add the group, and quote the new paragraph with its page number.",
          textTr:
            "Evet. Teşekkür eder, grubu ekler, yeni paragrafı sayfa numarasıyla alıntılarız.",
        },
        {
          id: "m5",
          sender: "them",
          time: "08:11",
          text: "And his demand that we cite his own three papers?",
          textTr: "Ya kendi üç makalesine atıf yapmamızı istemesi?",
        },
        {
          id: "m6",
          sender: "me",
          time: "08:13",
          text: "We cite the relevant one and explain, courteously, why the others fall outside our scope.",
          textTr:
            "İlgili olana atıf yapar, diğerlerinin neden kapsam dışında olduğunu kibarca açıklarız.",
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
            title: "Accepting a point",
            titleTr: "Bir noktayı kabul etme",
          },
          {
            id: "g2",
            title: "Declining a point",
            titleTr: "Bir noktayı reddetme",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "This falls outside our scope.",
            groupIndex: 1,
          },
          {
            id: "p2",
            text: "We have kept the original term because...",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "The control group has been added.",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "We respectfully disagree.",
            groupIndex: 1,
          },
          {
            id: "p5",
            text: "We thank the reviewer for noticing this.",
            groupIndex: 0,
          },
          {
            id: "p6",
            text: "We have rewritten page six.",
            groupIndex: 0,
          },
        ],
        hint: "Reddederken outside, disagree veya kept gibi ifadeler kullanılır.",
      },
      tips: [
        {
          en: "Wait a day before you answer.",
          tr: "Cevap vermeden önce bir gün bekle.",
        },
        {
          en: "Answer every point, even the unfair ones.",
          tr: "Haksız olanlar dahil her noktaya cevap ver.",
        },
        {
          en: "Quote your changes with page numbers.",
          tr: "Değişikliklerini sayfa numarasıyla alıntıla.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What does 'outside our scope' mean?",
          options: [
            "too far to travel",
            "seen without a telescope",
            "not part of what we study",
          ],
          correctIndex: 2,
          hint: "Çalışmanın sınırlarıyla ilgilidir.",
        },
        {
          id: "t1-q2",
          prompt: "Why keep the fierce reply in a drawer?",
          options: [
            "Paper is expensive.",
            "Sending it would hurt your case.",
            "The reviewer asked for it.",
          ],
          correctIndex: 1,
          hint: "Kızgınlıkla cevap vermenin sonucu.",
        },
        {
          id: "t1-q3",
          prompt: "Which reply is firm and polite?",
          options: [
            "The reviewer obviously can't read.",
            "We'll do whatever you say.",
            "We respectfully disagree, for two reasons.",
          ],
          correctIndex: 2,
          hint: "Gerekçeli ve saygılı olanı seç.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "He called our method naive!",
          options: [
            "Call him back after lunch.",
            "Rude, but is he right about anything?",
            "Naive has two dots.",
          ],
          correctIndex: 1,
          hint: "Eleştirinin özünü ara.",
        },
        {
          id: "t2-q2",
          prompt: "Should we cite all his papers?",
          options: [
            "The site is under repair.",
            "Yes, and his birthday.",
            "Only the one that's relevant.",
          ],
          correctIndex: 2,
          hint: "Ölçülü bir çözüm öner.",
        },
        {
          id: "t2-q3",
          prompt: "Is the control group really missing?",
          options: [
            "I'm afraid so. Let's add it.",
            "It's lost at the airport.",
            "We can't control everyone.",
          ],
          correctIndex: 0,
          hint: "Hatayı kabul edip düzelt.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["a", "We", "have", "new", "added", "control", "group"],
          answer: ["We", "have", "added", "a", "new", "control", "group"],
          hint: "Türkçesi: Yeni bir kontrol grubu ekledik.",
        },
        {
          id: "t3-q2",
          words: ["falls", "question", "our", "scope", "This", "outside"],
          answer: ["This", "question", "falls", "outside", "our", "scope"],
          hint: "Türkçesi: Bu soru kapsamımızın dışında kalıyor.",
        },
        {
          id: "t3-q3",
          words: ["every", "courtesy", "Answer", "single", "with", "point"],
          answer: ["Answer", "every", "single", "point", "with", "courtesy"],
          hint: "Türkçesi: Her noktaya nezaketle cevap ver.",
        },
      ],
    },
  },
  {
    id: "c1-writing-reporting-wrongdoing",
    level: "C1",
    title: "Usulsüzlük bildirmek",
    titleEn: "Reporting wrongdoing",
    summary: "Learn how to report misconduct carefully.",
    summaryTr: "Ciddi bir usulsüzlüğü suçlamadan belgelemeyi öğren.",
    glossary: {
      access: "erişim",
      altered: "değiştirmek",
      anxious: "endişeli",
      approval: "onay",
      confidential: "gizli",
      identity: "kimlik",
      invoices: "fatura",
      noticed: "fark etmek",
      present: "hazır bulunan",
      proof: "kanıt",
      report: "bildirmek",
      suspicion: "şüphe",
      wording: "sözcük seçimi",
    },
    model: {
      contactName: "Ethics Officer",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "me",
          time: "15:00",
          text: "I need to report something, and I'm anxious about getting the wording right.",
          textTr:
            "Bir şey bildirmem gerekiyor ve doğru sözcükleri seçmek konusunda endişeliyim.",
        },
        {
          id: "m2",
          sender: "them",
          time: "15:01",
          text: "Take your time. Stick to what you saw, when, and who else was present.",
          textTr:
            "Acele etmeyin. Ne gördüğünüze, ne zaman olduğuna ve kimlerin bulunduğuna bağlı kalın.",
        },
        {
          id: "m3",
          sender: "me",
          time: "15:03",
          text: "On the 4th of May, I noticed that two invoices had been altered after approval.",
          textTr:
            "4 Mayıs'ta iki faturanın onaydan sonra değiştirildiğini fark ettim.",
        },
        {
          id: "m4",
          sender: "them",
          time: "15:04",
          text: "Do you know who altered them?",
          textTr: "Kimin değiştirdiğini biliyor musunuz?",
        },
        {
          id: "m5",
          sender: "me",
          time: "15:05",
          text: "I have a suspicion, but no proof, so I'd rather not name anyone.",
          textTr:
            "Bir şüphem var ama kanıtım yok, bu yüzden kimsenin adını vermek istemem.",
        },
        {
          id: "m6",
          sender: "them",
          time: "15:07",
          text: "That's wise. The access log will tell us. Your identity will remain confidential.",
          textTr:
            "Akıllıca. Erişim kayıtları bize gösterecek. Kimliğiniz gizli kalacak.",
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
            title: "Observation",
            titleTr: "Gözlem",
          },
          {
            id: "g2",
            title: "Speculation",
            titleTr: "Tahmin",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "They've probably done it before.",
            groupIndex: 1,
          },
          {
            id: "p2",
            text: "Two invoices had been altered.",
            groupIndex: 0,
          },
          {
            id: "p3",
            text: "Three people were present.",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "I saw the file on 4 May.",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "Everyone knows who did it.",
            groupIndex: 1,
          },
          {
            id: "p6",
            text: "He must need the money.",
            groupIndex: 1,
          },
        ],
        hint: "Must, probably ve everyone knows tahmin içerir.",
      },
      tips: [
        {
          en: "Separate what you saw from what you suspect.",
          tr: "Gördüğünü şüphelendiğinden ayır.",
        },
        {
          en: "Record dates, documents and witnesses.",
          tr: "Tarihleri, belgeleri ve tanıkları kaydet.",
        },
        {
          en: "Ask how your identity will be protected.",
          tr: "Kimliğinin nasıl korunacağını sor.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What does 'altered' mean?",
          options: ["changed", "paid twice", "printed"],
          correctIndex: 0,
          hint: "Faturalara yapılan işlem.",
        },
        {
          id: "t1-q2",
          prompt: "Why not name the suspect?",
          options: [
            "There is no proof yet.",
            "The officer knows already.",
            "The name is too long.",
          ],
          correctIndex: 0,
          hint: "Şüphe ile kanıt arasındaki farkı düşün.",
        },
        {
          id: "t1-q3",
          prompt: "Which belongs in the report?",
          options: [
            "He has always seemed shifty.",
            "I reckon it's the new guy.",
            "The total changed from 300 to 900.",
          ],
          correctIndex: 2,
          hint: "Doğrulanabilir bilgiyi seç.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "What exactly did you notice?",
          options: [
            "Two invoices were changed after approval.",
            "Exactly at noon, sharp.",
            "I notice you've had a haircut.",
          ],
          correctIndex: 0,
          hint: "Gözlemini aktar.",
        },
        {
          id: "t2-q2",
          prompt: "Do you know who did it?",
          options: [
            "Who is a pronoun.",
            "I can't say so without proof.",
            "Yes, someone or other.",
          ],
          correctIndex: 1,
          hint: "Ölçülü davran.",
        },
        {
          id: "t2-q3",
          prompt: "Your name will stay confidential.",
          options: [
            "Thank you, that's a relief.",
            "Please print it in bold.",
            "I confide in my cat.",
          ],
          correctIndex: 0,
          hint: "Güvenceye tepki ver.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: [
            "after",
            "Two",
            "invoices",
            "altered",
            "been",
            "had",
            "approval",
          ],
          answer: [
            "Two",
            "invoices",
            "had",
            "been",
            "altered",
            "after",
            "approval",
          ],
          hint: "Türkçesi: İki fatura onaydan sonra değiştirilmişti.",
        },
        {
          id: "t3-q2",
          words: ["would", "not", "rather", "name", "I", "anyone"],
          answer: ["I", "would", "rather", "not", "name", "anyone"],
          hint: "Türkçesi: Kimsenin adını vermemeyi tercih ederim.",
        },
        {
          id: "t3-q3",
          words: [
            "will",
            "Your",
            "identity",
            "confidential",
            "remain",
            "strictly",
          ],
          answer: [
            "Your",
            "identity",
            "will",
            "remain",
            "strictly",
            "confidential",
          ],
          hint: "Türkçesi: Kimliğiniz kesinlikle gizli kalacak.",
        },
      ],
    },
  },
  {
    id: "c1-writing-writing-a-speech-for-someone-else",
    level: "C1",
    title: "Başkası adına konuşma yazmak",
    titleEn: "Writing a speech for someone else",
    summary: "Learn how to write in another person's voice.",
    summaryTr: "Başkasının sesine uyan bir konuşma yazmayı öğren.",
    glossary: {
      cuff: "kol ağzı",
      draft: "taslak",
      elegant: "zarif",
      failed: "başarısız olmak",
      guilty: "suçlu",
      henceforth: "bundan böyle",
      loaf: "somun",
      mayor: "belediye başkanı",
      metaphors: "benzetme",
      notices: "fark etmek",
      recordings: "kayıt",
      tends: "eğiliminde olmak",
      uncanny: "ürkütücü derecede benzer",
    },
    model: {
      contactName: "Mayor's Office",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "09:27",
          text: "The mayor says your draft is elegant, but that she'd never say 'henceforth'.",
          textTr:
            "Belediye başkanı taslağının zarif olduğunu ama asla 'henceforth' demeyeceğini söylüyor.",
        },
        {
          id: "m2",
          sender: "me",
          time: "09:29",
          text: "Guilty. That's my voice, not hers. Could I listen to her talking off the cuff?",
          textTr:
            "Suçluyum. O benim sesim, onun değil. Hazırlıksız konuşmalarını dinleyebilir miyim?",
        },
        {
          id: "m3",
          sender: "them",
          time: "09:30",
          text: "I'll send recordings. She tends to use short sentences and kitchen metaphors.",
          textTr:
            "Kayıtları gönderirim. Kısa cümleler ve mutfak benzetmeleri kullanır.",
        },
        {
          id: "m4",
          sender: "me",
          time: "09:31",
          text: "Then: You can't bake half a loaf. You can't build half a school.",
          textTr:
            "O zaman: Yarım ekmek pişiremezsiniz. Yarım okul da yapamazsınız.",
        },
        {
          id: "m5",
          sender: "them",
          time: "09:32",
          text: "That's uncanny. She'll think she wrote it herself.",
          textTr: "Ürkütücü derecede ona benziyor. Kendisi yazdı sanacak.",
        },
        {
          id: "m6",
          sender: "me",
          time: "09:33",
          text: "Good. If anyone notices the writer, I've failed.",
          textTr: "Güzel. Biri yazarı fark ederse başarısız olmuşum demektir.",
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
            title: "The mayor's voice",
            titleTr: "Başkanın sesi",
          },
          {
            id: "g2",
            title: "The writer's voice",
            titleTr: "Yazarın sesi",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "It is incumbent upon us.",
            groupIndex: 1,
          },
          {
            id: "p2",
            text: "Henceforth, we shall endeavour...",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "You can't bake half a loaf.",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "One might venture to suggest...",
            groupIndex: 1,
          },
          {
            id: "p5",
            text: "That pot has boiled long enough.",
            groupIndex: 0,
          },
          {
            id: "p6",
            text: "Let's roll up our sleeves.",
            groupIndex: 0,
          },
        ],
        hint: "Başkan kısa cümleler ve mutfak benzetmeleri kullanır.",
      },
      tips: [
        {
          en: "Listen to how the person really speaks.",
          tr: "Kişinin gerçekte nasıl konuştuğunu dinle.",
        },
        {
          en: "Write for the ear: short, rhythmic lines.",
          tr: "Kulağa göre yaz: kısa ve ritmik cümleler.",
        },
        {
          en: "Remove words the speaker would never use.",
          tr: "Konuşmacının asla kullanmayacağı sözcükleri çıkar.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What does 'off the cuff' mean?",
          options: [
            "without a jacket",
            "in a loud voice",
            "without preparation",
          ],
          correctIndex: 2,
          hint: "Hazırlıksız konuşmak.",
        },
        {
          id: "t1-q2",
          prompt: "What does 'uncanny' mean here?",
          options: ["strangely accurate", "very funny", "badly written"],
          correctIndex: 0,
          hint: "Şaşırtıcı ölçüde benzer.",
        },
        {
          id: "t1-q3",
          prompt: "Which line is easiest to say aloud?",
          options: [
            "The construction thereof is imperative.",
            "Notwithstanding prior commitments, we proceed.",
            "We build it, or we lose it.",
          ],
          correctIndex: 2,
          hint: "Kısa ve ritmik cümleyi seç.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "She would never say 'henceforth'.",
          options: [
            "Then she can say it fourth.",
            "Never say never again.",
            "Then I'll use 'from now on'.",
          ],
          correctIndex: 2,
          hint: "Sese uygun sözcük öner.",
        },
        {
          id: "t2-q2",
          prompt: "How will you learn her style?",
          options: [
            "She styles her own hair.",
            "I learnt it by post.",
            "By listening to her recordings.",
          ],
          correctIndex: 2,
          hint: "Yöntemi belirt.",
        },
        {
          id: "t2-q3",
          prompt: "She thinks she wrote it herself!",
          options: [
            "She wrote it with a pen.",
            "Then she should pay herself.",
            "That's the best compliment I could get.",
          ],
          correctIndex: 2,
          hint: "Amacına ulaştığını göster.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["half", "You", "can't", "a", "build", "school"],
          answer: ["You", "can't", "build", "half", "a", "school"],
          hint: "Türkçesi: Yarım okul yapamazsınız.",
        },
        {
          id: "t3-q2",
          words: ["my", "voice,", "hers", "is", "That", "not"],
          answer: ["That", "is", "my", "voice,", "not", "hers"],
          hint: "Türkçesi: O benim sesim, onun değil.",
        },
        {
          id: "t3-q3",
          words: ["use", "She", "very", "tends", "sentences", "to", "short"],
          answer: ["She", "tends", "to", "use", "very", "short", "sentences"],
          hint: "Türkçesi: Çok kısa cümleler kullanma eğiliminde.",
        },
      ],
    },
  },
  {
    id: "c1-writing-reviewing-a-novel-critically",
    level: "C1",
    title: "Roman eleştirisi",
    titleEn: "Reviewing a novel critically",
    summary: "Learn how to review a novel without just retelling it.",
    summaryTr: "Bir romanı özet tuzağına düşmeden eleştirmeyi öğren.",
    glossary: {
      attempting: "denemek",
      ceiling: "tavan",
      cover: "kapak",
      criticism: "eleştiri",
      cruel: "zalim",
      pity: "acımak",
      plot: "olay örgüsü",
      quotation: "alıntı",
      review: "eleştiri",
      scene: "sahne",
      silent: "sessiz",
      succeeds: "başarmak",
      tiles: "karo",
      whether: "olup olmadığını",
    },
    model: {
      contactName: "Literary Editor",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "16:00",
          text: "Two thirds of your review is plot. I could have read the back cover.",
          textTr:
            "Eleştirinin üçte ikisi olay örgüsü. Arka kapağı da okuyabilirdim.",
        },
        {
          id: "m2",
          sender: "me",
          time: "16:01",
          text: "What should I be doing instead?",
          textTr: "Onun yerine ne yapmalıyım?",
        },
        {
          id: "m3",
          sender: "them",
          time: "16:02",
          text: "Tell me what the book is attempting, and whether it gets there.",
          textTr: "Kitabın neyi denediğini ve başarıp başarmadığını söyle.",
        },
        {
          id: "m4",
          sender: "me",
          time: "16:04",
          text: "It wants us to pity a cruel father. For me it succeeds, but only once he falls silent.",
          textTr:
            "Zalim bir babaya acımamızı istiyor. Bence başarıyor ama ancak baba sustuktan sonra.",
        },
        {
          id: "m5",
          sender: "them",
          time: "16:06",
          text: "Now that's criticism. Can you back it up?",
          textTr: "İşte bu eleştiri. Destekleyebilir misin?",
        },
        {
          id: "m6",
          sender: "me",
          time: "16:08",
          text: "With one short quotation from the hospital scene, where he counts ceiling tiles.",
          textTr:
            "Hastane sahnesinden, tavan karolarını saydığı yerden kısa bir alıntıyla.",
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
            title: "Criticism",
            titleTr: "Eleştiri",
          },
          {
            id: "g2",
            title: "Plot summary",
            titleTr: "Olay özeti",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "The sister finds a letter.",
            groupIndex: 1,
          },
          {
            id: "p2",
            text: "The ending feels unearned.",
            groupIndex: 0,
          },
          {
            id: "p3",
            text: "The dialogue carries the book.",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "Then the father moves to Lyon.",
            groupIndex: 1,
          },
          {
            id: "p5",
            text: "Its sympathy arrives too late.",
            groupIndex: 0,
          },
          {
            id: "p6",
            text: "In chapter two, they argue.",
            groupIndex: 1,
          },
        ],
        hint: "Eleştiri değerlendirir, özet olanı aktarır.",
      },
      tips: [
        {
          en: "Judge the book by what it attempts.",
          tr: "Kitabı neyi denediğine göre değerlendir.",
        },
        {
          en: "Support each judgement with a brief quotation.",
          tr: "Her yargıyı kısa bir alıntıyla destekle.",
        },
        {
          en: "Keep the plot to a few sentences.",
          tr: "Olay örgüsünü birkaç cümleyle sınırla.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What does an 'unearned' ending mean?",
          options: [
            "The author wasn't paid.",
            "The ending is missing.",
            "The story hasn't prepared for it.",
          ],
          correctIndex: 2,
          hint: "Hikâyenin hazırlamadığı bir son.",
        },
        {
          id: "t1-q2",
          prompt: "Which sentence is criticism?",
          options: [
            "The silence says more than the speeches.",
            "The family owns a small hotel.",
            "The novel has thirty chapters.",
          ],
          correctIndex: 0,
          hint: "Değerlendirme içereni seç.",
        },
        {
          id: "t1-q3",
          prompt: "Why quote the ceiling tiles?",
          options: [
            "to make the review longer",
            "to reveal the ending",
            "as evidence for the judgement",
          ],
          correctIndex: 2,
          hint: "Kanıt göstermekle ilgilidir.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "What is the book attempting?",
          options: [
            "A book can't do sport.",
            "It attempted three hundred pages.",
            "To make us pity a cruel man.",
          ],
          correctIndex: 2,
          hint: "Amacı belirt.",
        },
        {
          id: "t2-q2",
          prompt: "Can you support that view?",
          options: [
            "The view is lovely from here.",
            "Yes, with a line from the hospital scene.",
            "My chair supports my back.",
          ],
          correctIndex: 1,
          hint: "Kanıt sun.",
        },
        {
          id: "t2-q3",
          prompt: "Your review is mostly plot.",
          options: [
            "I'll cut it and argue more.",
            "Most reviews are printed.",
            "I plotted it on a chart.",
          ],
          correctIndex: 0,
          hint: "Düzeltme öner.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["novel", "unearned", "feels", "ending", "of", "The", "the"],
          answer: ["The", "ending", "of", "the", "novel", "feels", "unearned"],
          hint: "Türkçesi: Romanın sonu hak edilmemiş gibi duruyor.",
        },
        {
          id: "t3-q2",
          words: ["The", "carries", "the", "dialogue", "whole", "book"],
          answer: ["The", "dialogue", "carries", "the", "whole", "book"],
          hint: "Türkçesi: Diyaloglar bütün kitabı taşıyor.",
        },
        {
          id: "t3-q3",
          words: ["Judge", "book", "by", "it", "the", "attempts", "what"],
          answer: ["Judge", "the", "book", "by", "what", "it", "attempts"],
          hint: "Türkçesi: Kitabı neyi denediğine göre değerlendir.",
        },
      ],
    },
  },
  {
    id: "c1-writing-translating-an-idiom",
    level: "C1",
    title: "Deyimi çevirmek",
    titleEn: "Translating an idiom",
    summary: "Learn how to carry an idiom into another language.",
    summaryTr: "Bir deyimin anlamını, tonunu ve etkisini aktarmayı öğren.",
    glossary: {
      aunt: "teyze",
      bless: "kutsamak",
      breathes: "nefes almak",
      character: "karakter",
      form: "biçim",
      function: "işlev",
      matters: "önemli olmak",
      outdone: "aşmış",
      quarrel: "kavga",
      quietly: "sessizce",
      spell: "büyü",
      strange: "tuhaf",
      stuck: "takılmış",
    },
    model: {
      contactName: "Translator Noor",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "11:54",
          text: "I'm stuck on 'eline sağlık' in this novel. 'Health to your hand' sounds like a spell.",
          textTr:
            "Bu romandaki 'eline sağlık' ifadesinde takıldım. 'Health to your hand' büyü gibi duruyor.",
        },
        {
          id: "m2",
          sender: "me",
          time: "11:55",
          text: "What is the character actually doing with those words?",
          textTr: "Karakter o sözlerle aslında ne yapıyor?",
        },
        {
          id: "m3",
          sender: "them",
          time: "11:56",
          text: "Thanking her aunt, and quietly ending a quarrel.",
          textTr:
            "Teyzesine teşekkür ediyor ve sessizce bir kavgayı bitiriyor.",
        },
        {
          id: "m4",
          sender: "me",
          time: "11:58",
          text: "Then the function matters more than the form. Perhaps: You've outdone yourself.",
          textTr:
            "O zaman biçimden çok işlev önemli. Belki: You've outdone yourself.",
        },
        {
          id: "m5",
          sender: "them",
          time: "11:59",
          text: "It loses the hands, though, and the novel is full of hands.",
          textTr: "Ama eller kayboluyor, roman ise ellerle dolu.",
        },
        {
          id: "m6",
          sender: "me",
          time: "12:01",
          text: "In that case, keep them: Bless those hands of yours. A little strange, but it breathes.",
          textTr:
            "O hâlde koru: Bless those hands of yours. Biraz tuhaf ama canlı.",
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
            title: "Keeping the form",
            titleTr: "Biçimi koruma",
          },
          {
            id: "g2",
            title: "Keeping the function",
            titleTr: "İşlevi koruma",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "You've outdone yourself.",
            groupIndex: 1,
          },
          {
            id: "p2",
            text: "a natural English thank-you",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "Health to your hand.",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "a word-for-word version",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "That was delicious, thank you.",
            groupIndex: 1,
          },
          {
            id: "p6",
            text: "Bless those hands of yours.",
            groupIndex: 0,
          },
        ],
        hint: "Biçimi koruyanlar elden veya kelimesi kelimesine çeviriden söz eder.",
      },
      tips: [
        {
          en: "Ask what the phrase does in the scene.",
          tr: "İfadenin sahnede ne yaptığını sor.",
        },
        {
          en: "Notice images the author repeats.",
          tr: "Yazarın yinelediği imgelere dikkat et.",
        },
        {
          en: "Accept that something will be lost.",
          tr: "Bir şeylerin kaybolacağını kabul et.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What is the 'function' of a phrase?",
          options: [
            "what it does in context",
            "how long it is",
            "how it is spelled",
          ],
          correctIndex: 0,
          hint: "Sahnede üstlendiği görev.",
        },
        {
          id: "t1-q2",
          prompt: "What does 'You've outdone yourself' mean?",
          options: [
            "You've made a mistake.",
            "You've done better than ever.",
            "You've gone outside.",
          ],
          correctIndex: 1,
          hint: "Kendini aşmak.",
        },
        {
          id: "t1-q3",
          prompt: "Why might 'hands' matter here?",
          options: [
            "The novel repeats that image.",
            "The aunt has lost a hand.",
            "Hands are easy to translate.",
          ],
          correctIndex: 0,
          hint: "Metindeki imgeleri düşün.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "'Health to your hand' sounds odd.",
          options: [
            "Then wash your hands first.",
            "Odd numbers are fun.",
            "What is the speaker trying to do?",
          ],
          correctIndex: 2,
          hint: "İşlevi sorgula.",
        },
        {
          id: "t2-q2",
          prompt: "But we lose the image of hands.",
          options: [
            "Images are too heavy.",
            "Then let's find a version that keeps it.",
            "Look for it under the table.",
          ],
          correctIndex: 1,
          hint: "Biçimi koruyan bir çözüm öner.",
        },
        {
          id: "t2-q3",
          prompt: "Is a perfect translation possible?",
          options: [
            "It's possible to be a hand.",
            "Probably not, but a living one is.",
            "Yes, I'm perfectly well.",
          ],
          correctIndex: 1,
          hint: "Gerçekçi bir cevap ver.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["The", "than", "more", "function", "form", "matters", "the"],
          answer: ["The", "function", "matters", "more", "than", "the", "form"],
          hint: "Türkçesi: İşlev biçimden daha önemlidir.",
        },
        {
          id: "t3-q2",
          words: [
            "Something",
            "translation",
            "always",
            "in",
            "be",
            "lost",
            "will",
          ],
          answer: [
            "Something",
            "will",
            "always",
            "be",
            "lost",
            "in",
            "translation",
          ],
          hint: "Türkçesi: Çeviride her zaman bir şey kaybolur.",
        },
        {
          id: "t3-q3",
          words: ["It", "it", "sounds", "strange,", "but", "breathes"],
          answer: ["It", "sounds", "strange,", "but", "it", "breathes"],
          hint: "Türkçesi: Tuhaf duruyor ama canlı.",
        },
      ],
    },
  },
  {
    id: "c1-writing-a-column-about-a-cat",
    level: "C1",
    title: "Kedi üzerine bir köşe yazısı",
    titleEn: "A column about a cat",
    summary: "Learn how to turn an everyday subject into a real column.",
    summaryTr: "Gündelik bir konudan düşündüren bir yazı çıkarmayı öğren.",
    glossary: {
      bar: "çıta",
      column: "köşe yazısı",
      detail: "ayrıntı",
      evening: "akşam",
      feed: "beslemek",
      ignored: "görmezden gelmek",
      inspect: "incelemek",
      lead: "varmak",
      mother: "anne",
      realise: "farkında olmak",
      teenage: "ergenlik",
    },
    model: {
      contactName: "Weekend Editor Judith",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "16:05",
          text: "A column about your cat? You realise the bar is high. Everybody has a cat column.",
          textTr:
            "Kedin hakkında bir köşe yazısı mı? Çıtanın yüksek olduğunu biliyorsun. Herkesin bir kedi yazısı var.",
        },
        {
          id: "m2",
          sender: "me",
          time: "16:07",
          text: "It isn't really about Rocky. It's about being ignored by someone you feed.",
          textTr:
            "Aslında Rocky hakkında değil. Beslediğin biri tarafından görmezden gelinmek hakkında.",
        },
        {
          id: "m3",
          sender: "them",
          time: "16:08",
          text: "Now I'm listening. Give me a detail.",
          textTr: "Şimdi dinliyorum. Bana bir ayrıntı ver.",
        },
        {
          id: "m4",
          sender: "me",
          time: "16:09",
          text: "He waits by the door every evening, then walks past me to inspect the bag.",
          textTr:
            "Her akşam kapıda bekler, sonra yanımdan geçip çantayı inceler.",
        },
        {
          id: "m5",
          sender: "them",
          time: "16:11",
          text: "Ha! And where does it lead?",
          textTr: "Ha! Peki bu nereye varıyor?",
        },
        {
          id: "m6",
          sender: "me",
          time: "16:12",
          text: "To my teenage years, and what my mother must have felt when I came home.",
          textTr:
            "Ergenlik yıllarıma ve ben eve geldiğimde annemin neler hissetmiş olabileceğine.",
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
            title: "The surface",
            titleTr: "Görünen konu",
          },
          {
            id: "g2",
            title: "The deeper subject",
            titleTr: "Derindeki konu",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "being taken for granted",
            groupIndex: 1,
          },
          {
            id: "p2",
            text: "Rocky waits by the door.",
            groupIndex: 0,
          },
          {
            id: "p3",
            text: "how parents love in silence",
            groupIndex: 1,
          },
          {
            id: "p4",
            text: "He inspects the shopping bag.",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "He sleeps on my keyboard.",
            groupIndex: 0,
          },
          {
            id: "p6",
            text: "care without thanks",
            groupIndex: 1,
          },
        ],
        hint: "Derin konu, kediyi aşan insani bir duygudur.",
      },
      tips: [
        {
          en: "Find the second subject under the first.",
          tr: "İlk konunun altındaki ikinci konuyu bul.",
        },
        {
          en: "Use details nobody else could invent.",
          tr: "Başkasının uyduramayacağı ayrıntılar kullan.",
        },
        {
          en: "Trust the reader to make the connection.",
          tr: "Bağlantıyı kurması için okura güven.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What does 'the bar is high' mean?",
          options: [
            "the standard is demanding",
            "the cafe is upstairs",
            "the shelf is too tall",
          ],
          correctIndex: 0,
          hint: "Beklentinin yüksek olması.",
        },
        {
          id: "t1-q2",
          prompt: "What does 'taken for granted' mean?",
          options: [
            "given a large grant",
            "not appreciated enough",
            "taken to the vet",
          ],
          correctIndex: 1,
          hint: "Değeri bilinmemek.",
        },
        {
          id: "t1-q3",
          prompt: "What makes the topic fresh?",
          options: [
            "the photo of the cat",
            "the number of words",
            "the turn towards the mother",
          ],
          correctIndex: 2,
          hint: "Yazının vardığı yeri düşün.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "Everybody has a cat column.",
          options: [
            "Then everybody is a vet.",
            "My cat reads them all.",
            "Mine is really about my mother.",
          ],
          correctIndex: 2,
          hint: "Farklı yönünü göster.",
        },
        {
          id: "t2-q2",
          prompt: "Give me a detail.",
          options: [
            "Details cost extra.",
            "He is a very detailed cat.",
            "He walks past me to check the bag.",
          ],
          correctIndex: 2,
          hint: "Özgün bir gözlem ver.",
        },
        {
          id: "t2-q3",
          prompt: "Should I explain the link at the end?",
          options: [
            "No, trust the reader to see it.",
            "Explain it to the cat.",
            "Yes, the link is broken.",
          ],
          correctIndex: 0,
          hint: "Okura güvenmeyi öner.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["about", "cat", "not", "really", "is", "It", "the"],
          answer: ["It", "is", "not", "really", "about", "the", "cat"],
          hint: "Türkçesi: Aslında kedi hakkında değil.",
        },
        {
          id: "t3-q2",
          words: ["He", "walks", "bag", "to", "inspect", "the", "past", "me"],
          answer: ["He", "walks", "past", "me", "to", "inspect", "the", "bag"],
          hint: "Türkçesi: Çantayı incelemek için yanımdan geçer.",
        },
        {
          id: "t3-q3",
          words: ["connection", "to", "the", "make", "reader", "the", "Trust"],
          answer: ["Trust", "the", "reader", "to", "make", "the", "connection"],
          hint: "Türkçesi: Bağlantıyı kurması için okura güven.",
        },
      ],
    },
  },
  {
    id: "c1-writing-putting-legal-text-into-plain-english",
    level: "C1",
    title: "Sade hukuk dili",
    titleEn: "Putting legal text into plain English",
    summary: "Learn how to simplify legal text without changing it.",
    summaryTr: "Hukuki bir metni anlamını bozmadan sadeleştirmeyi öğren.",
    glossary: {
      clause: "madde",
      damage: "hasar",
      howsoever: "her nasılsa",
      indemnify: "tazmin etmek",
      insist: "ısrar etmek",
      landlord: "ev sahibi",
      lawyers: "avukat",
      loss: "zarar",
      opposite: "karşıt",
      outrageous: "akıl almaz",
      plain: "sade",
      precision: "kesinlik",
      tenant: "kiracı",
    },
    model: {
      contactName: "Legal Designer Amir",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "17:39",
          text: "Clause nine: The tenant shall indemnify the landlord against any loss howsoever arising.",
          textTr:
            "Dokuzuncu madde: Kiracı, ne şekilde doğarsa doğsun her türlü zararı ev sahibine tazmin eder.",
        },
        {
          id: "m2",
          sender: "me",
          time: "17:41",
          text: "Nobody renting their first flat will understand that.",
          textTr: "İlk dairesini kiralayan hiç kimse bunu anlamaz.",
        },
        {
          id: "m3",
          sender: "them",
          time: "17:43",
          text: "The lawyers insist on precision, mind you.",
          textTr: "Yine de avukatlar kesinlikte ısrar ediyor.",
        },
        {
          id: "m4",
          sender: "me",
          time: "17:44",
          text: "Plain isn't the opposite of precise. How about: You must pay for any damage, whoever causes it?",
          textTr:
            "Sade, kesinin karşıtı değil. Şuna ne dersin: Kim yaparsa yapsın, her hasarı siz ödersiniz?",
        },
        {
          id: "m5",
          sender: "them",
          time: "17:46",
          text: "Put like that, the clause sounds outrageous.",
          textTr: "Böyle söylenince madde akıl almaz duruyor.",
        },
        {
          id: "m6",
          sender: "me",
          time: "17:47",
          text: "Which is precisely why it was written the other way.",
          textTr: "Zaten tam da bu yüzden öbür türlü yazılmış.",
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
            title: "Legalese",
            titleTr: "Ağır hukuk dili",
          },
          {
            id: "g2",
            title: "Plain English",
            titleTr: "Sade İngilizce",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "the aforementioned premises",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "shall indemnify",
            groupIndex: 0,
          },
          {
            id: "p3",
            text: "the flat",
            groupIndex: 1,
          },
          {
            id: "p4",
            text: "whatever the cause",
            groupIndex: 1,
          },
          {
            id: "p5",
            text: "howsoever arising",
            groupIndex: 0,
          },
          {
            id: "p6",
            text: "must pay for the loss",
            groupIndex: 1,
          },
        ],
        hint: "Ağır hukuk dilinde gündelik hayatta duyulmayan sözcükler bulunur.",
      },
      tips: [
        {
          en: "Address the reader as you.",
          tr: "Okura you diye seslen.",
        },
        {
          en: "Replace shall with must for duties.",
          tr: "Yükümlülüklerde shall yerine must kullan.",
        },
        {
          en: "Check every rewrite with a lawyer.",
          tr: "Her sadeleştirmeyi bir avukata denetlet.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What does 'indemnify' mean?",
          options: [
            "pay for someone's loss",
            "sue in court",
            "sign a contract",
          ],
          correctIndex: 0,
          hint: "Zararı karşılamak.",
        },
        {
          id: "t1-q2",
          prompt: "What did the plain version reveal?",
          options: [
            "that the flat was damaged",
            "that the lawyer was absent",
            "that the clause was unfair",
          ],
          correctIndex: 2,
          hint: "Sadeleşince ortaya çıkanı düşün.",
        },
        {
          id: "t1-q3",
          prompt: "Which is plain and precise?",
          options: [
            "Notice shall be duly tendered.",
            "Just let us know at some point.",
            "You must give 30 days' notice.",
          ],
          correctIndex: 2,
          hint: "Hem açık hem kesin olmalı.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "The lawyers insist on precision.",
          options: [
            "They insisted on lunch.",
            "Then let's be vague.",
            "Plain language can be precise too.",
          ],
          correctIndex: 2,
          hint: "Yanlış karşıtlığı düzelt.",
        },
        {
          id: "t2-q2",
          prompt: "Put like that, it sounds outrageous.",
          options: [
            "I put it on the shelf.",
            "Then turn the sound down.",
            "Perhaps because it is.",
          ],
          correctIndex: 2,
          hint: "Maddenin içeriğini sorgula.",
        },
        {
          id: "t2-q3",
          prompt: "What does 'the premises' mean here?",
          options: [
            "Simply the flat.",
            "The first minister.",
            "A small promise.",
          ],
          correctIndex: 0,
          hint: "Sade karşılığını ver.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["is", "opposite", "of", "precise", "not", "Plain", "the"],
          answer: ["Plain", "is", "not", "the", "opposite", "of", "precise"],
          hint: "Türkçesi: Sade, kesinin karşıtı değildir.",
        },
        {
          id: "t3-q2",
          words: ["damage", "any", "for", "pay", "must", "You"],
          answer: ["You", "must", "pay", "for", "any", "damage"],
          hint: "Türkçesi: Her hasarın bedelini ödemelisiniz.",
        },
        {
          id: "t3-q3",
          words: ["clause", "Nobody", "understand", "will", "such", "a"],
          answer: ["Nobody", "will", "understand", "such", "a", "clause"],
          hint: "Türkçesi: Böyle bir maddeyi kimse anlamaz.",
        },
      ],
    },
  },
  {
    id: "c1-writing-negotiating-a-contract-clause",
    level: "C1",
    title: "Sözleşme maddesi pazarlığı",
    titleEn: "Negotiating a contract clause",
    summary: "Learn how to argue for a change in a contract.",
    summaryTr: "Bir sözleşme maddesini gerekçeyle değiştirtmeyi öğren.",
    glossary: {
      acceptable: "kabul edilebilir",
      assigns: "devretmek",
      board: "yönetim kurulu",
      clause: "madde",
      contract: "sözleşme",
      drafted: "kaleme almak",
      fairly: "oldukça",
      pause: "duraksama",
      perpetuity: "süresizlik",
      revert: "geri dönmek",
      standard: "standart",
      term: "süre",
      unless: "-mediği sürece",
    },
    model: {
      contactName: "Publisher Rights Desk",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "me",
          time: "18:05",
          text: "I'm happy with most of the contract, but clause twelve gives me pause.",
          textTr:
            "Sözleşmenin büyük bölümünden memnunum ama on ikinci madde beni düşündürüyor.",
        },
        {
          id: "m2",
          sender: "them",
          time: "18:07",
          text: "The one on film rights? It's fairly standard.",
          textTr: "Film haklarıyla ilgili olan mı? Oldukça standarttır.",
        },
        {
          id: "m3",
          sender: "me",
          time: "18:08",
          text: "It may be, but as drafted it assigns them to you in perpetuity.",
          textTr: "Olabilir ama bu hâliyle hakları size süresiz devrediyor.",
        },
        {
          id: "m4",
          sender: "them",
          time: "18:09",
          text: "What would you find acceptable?",
          textTr: "Neyi kabul edilebilir bulurdunuz?",
        },
        {
          id: "m5",
          sender: "me",
          time: "18:10",
          text: "A five-year term, after which the rights revert to me unless a film is in production.",
          textTr:
            "Beş yıllık bir süre; film yapım aşamasında değilse haklar sonunda bana döner.",
        },
        {
          id: "m6",
          sender: "them",
          time: "18:11",
          text: "I could take seven to my board. Shall we meet there?",
          textTr: "Yönetime yedi yılı götürebilirim. Orada buluşalım mı?",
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
            title: "Raising a concern",
            titleTr: "Kaygıyı dile getirme",
          },
          {
            id: "g2",
            title: "Proposing a change",
            titleTr: "Değişiklik önerme",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "This clause gives me pause.",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "Could we replace 'all' with 'film'?",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "A five-year term would be fairer.",
            groupIndex: 1,
          },
          {
            id: "p4",
            text: "I'm uneasy about the wording.",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "The rights should revert to me.",
            groupIndex: 1,
          },
          {
            id: "p6",
            text: "As drafted, it goes too far.",
            groupIndex: 0,
          },
        ],
        hint: "Öneriler maddenin nasıl olması gerektiğini söyler.",
      },
      tips: [
        {
          en: "Praise what works before raising a problem.",
          tr: "Sorunu açmadan önce iyi olanı belirt.",
        },
        {
          en: "Attack the wording, not the people.",
          tr: "Kişileri değil, ifadeyi eleştir.",
        },
        {
          en: "Bring an alternative text with you.",
          tr: "Yanında alternatif bir metin getir.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What does 'in perpetuity' mean?",
          options: ["for five years", "for ever", "for a high fee"],
          correctIndex: 1,
          hint: "Süresiz olarak.",
        },
        {
          id: "t1-q2",
          prompt: "What does 'revert' mean here?",
          options: [
            "be read once more",
            "return to the owner",
            "be sold again",
          ],
          correctIndex: 1,
          hint: "Hakların geri dönmesi.",
        },
        {
          id: "t1-q3",
          prompt: "How strong is 'gives me pause'?",
          options: [
            "It is a direct threat.",
            "It means full agreement.",
            "It signals doubt politely.",
          ],
          correctIndex: 2,
          hint: "Nazik bir tereddüt ifadesidir.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "It's fairly standard.",
          options: [
            "Even so, I'd like a time limit.",
            "Then it needs a flag.",
            "My standards are fair too.",
          ],
          correctIndex: 0,
          hint: "Kibarca ısrar et.",
        },
        {
          id: "t2-q2",
          prompt: "What would you accept?",
          options: [
            "I accepted it yesterday.",
            "I accept cards and cash.",
            "Five years, then the rights return to me.",
          ],
          correctIndex: 2,
          hint: "Somut bir seçenek sun.",
        },
        {
          id: "t2-q3",
          prompt: "Shall we say seven years?",
          options: [
            "Six, and we have a deal.",
            "Seven came after six.",
            "You say it very well.",
          ],
          correctIndex: 0,
          hint: "Uzlaşmaya yaklaş.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["clause", "pause", "gives", "This", "serious", "me"],
          answer: ["This", "clause", "gives", "me", "serious", "pause"],
          hint: "Türkçesi: Bu madde beni ciddi biçimde düşündürüyor.",
        },
        {
          id: "t3-q2",
          words: ["revert", "should", "The", "author", "to", "rights", "the"],
          answer: ["The", "rights", "should", "revert", "to", "the", "author"],
          hint: "Türkçesi: Haklar yazara geri dönmeli.",
        },
        {
          id: "t3-q3",
          words: ["A", "would", "fairer", "term", "much", "be", "five-year"],
          answer: ["A", "five-year", "term", "would", "be", "much", "fairer"],
          hint: "Türkçesi: Beş yıllık bir süre çok daha adil olurdu.",
        },
      ],
    },
  },
  {
    id: "c1-writing-replying-to-public-criticism",
    level: "C1",
    title: "Herkese açık eleştiriye yanıt",
    titleEn: "Replying to public criticism",
    summary: "Learn how to answer criticism in public.",
    summaryTr:
      "Kalabalık önünde gelen eleştiriye soğukkanlı yanıt vermeyi öğren.",
    glossary: {
      accurate: "doğru",
      claim: "iddia",
      colonial: "sömürge dönemine ait",
      confirmation: "onay",
      criminals: "suçlu",
      hides: "gizlemek",
      insult: "hakaret",
      labels: "etiket",
      partly: "kısmen",
      past: "geçmiş",
      post: "gönderi",
      shoulder: "omuz",
      silence: "sessizlik",
    },
    model: {
      contactName: "Social Media Lead",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "15:16",
          text: "A post saying our museum hides its colonial past has 40,000 likes. Do we ignore it?",
          textTr:
            "Müzemizin sömürge geçmişini gizlediğini söyleyen gönderi 40.000 beğeni aldı. Görmezden mi gelelim?",
        },
        {
          id: "m2",
          sender: "me",
          time: "15:18",
          text: "No. Silence would read as confirmation. Is the claim accurate?",
          textTr: "Hayır. Sessizlik onay gibi okunur. İddia doğru mu?",
        },
        {
          id: "m3",
          sender: "them",
          time: "15:20",
          text: "Partly. Two rooms still have labels from the seventies.",
          textTr: "Kısmen. İki salonda hâlâ yetmişlerden kalma etiketler var.",
        },
        {
          id: "m4",
          sender: "me",
          time: "15:22",
          text: "Then we own it: You're right about rooms four and five. New labels go up in March.",
          textTr:
            "O zaman sahipleniriz: Dört ve beş numaralı salonlar konusunda haklısınız. Yeni etiketler martta geliyor.",
        },
        {
          id: "m5",
          sender: "them",
          time: "15:23",
          text: "And the people calling us criminals?",
          textTr: "Ya bize suçlu diyenler?",
        },
        {
          id: "m6",
          sender: "me",
          time: "15:25",
          text: "We answer the question, not the insult. Everyone else is reading over their shoulder.",
          textTr:
            "Hakarete değil, soruya cevap veririz. Diğer herkes omuzlarının üstünden okuyor.",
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
            title: "Owning it",
            titleTr: "Sahiplenme",
          },
          {
            id: "g2",
            title: "Deflecting",
            titleTr: "Geçiştirme",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "Other museums are worse.",
            groupIndex: 1,
          },
          {
            id: "p2",
            text: "You're right about room four.",
            groupIndex: 0,
          },
          {
            id: "p3",
            text: "We take this very seriously.",
            groupIndex: 1,
          },
          {
            id: "p4",
            text: "We should have acted sooner.",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "New labels go up in March.",
            groupIndex: 0,
          },
          {
            id: "p6",
            text: "You've misunderstood us.",
            groupIndex: 1,
          },
        ],
        hint: "Somut bir adım içermeyen genel sözler geçiştirmedir.",
      },
      tips: [
        {
          en: "Admit what is true before correcting the rest.",
          tr: "Gerisini düzeltmeden önce doğru olanı kabul et.",
        },
        {
          en: "Write for the silent readers, too.",
          tr: "Sessiz okurları da düşünerek yaz.",
        },
        {
          en: "Give a date, not only a feeling.",
          tr: "Yalnızca duygu değil, tarih de ver.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "Why is 'We take this very seriously' weak?",
          options: [
            "It is far too rude.",
            "It commits to nothing.",
            "It admits too much.",
          ],
          correctIndex: 1,
          hint: "Somut bir adım içermez.",
        },
        {
          id: "t1-q2",
          prompt: "Who are the 'silent readers'?",
          options: [
            "the museum guards",
            "people watching without commenting",
            "people reading in a library",
          ],
          correctIndex: 1,
          hint: "Omuz üstünden okuyanları düşün.",
        },
        {
          id: "t1-q3",
          prompt: "What does 'own it' mean here?",
          options: [
            "keep it secret",
            "buy the museum",
            "accept responsibility",
          ],
          correctIndex: 2,
          hint: "Sorumluluk üstlenmek.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "Should we stay silent?",
          options: [
            "No, people would take that as a yes.",
            "We stayed at a hotel.",
            "Yes, silence is on sale.",
          ],
          correctIndex: 0,
          hint: "Sessizliğin nasıl okunacağını belirt.",
        },
        {
          id: "t2-q2",
          prompt: "Is the claim accurate?",
          options: [
            "In part, and we should say so.",
            "It claimed a prize.",
            "It's a partly cloudy claim.",
          ],
          correctIndex: 0,
          hint: "Dürüst ol.",
        },
        {
          id: "t2-q3",
          prompt: "Someone has just insulted us.",
          options: [
            "Answer the point, not the tone.",
            "Is he good at insults?",
            "Insult them twice as hard.",
          ],
          correctIndex: 0,
          hint: "Soğukkanlı bir strateji öner.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["as", "confirmation", "read", "would", "Silence"],
          answer: ["Silence", "would", "read", "as", "confirmation"],
          hint: "Türkçesi: Sessizlik onay gibi okunur.",
        },
        {
          id: "t3-q2",
          words: ["rooms", "these", "about", "two", "are", "You", "right"],
          answer: ["You", "are", "right", "about", "these", "two", "rooms"],
          hint: "Türkçesi: Bu iki salon konusunda haklısınız.",
        },
        {
          id: "t3-q3",
          words: ["not", "the", "question", "the", "Answer", "and", "insult"],
          answer: ["Answer", "the", "question", "and", "not", "the", "insult"],
          hint: "Türkçesi: Hakarete değil, soruya cevap ver.",
        },
      ],
    },
  },
  {
    id: "c1-writing-explaining-science-to-everyone",
    level: "C1",
    title: "Bilimi halka anlatmak",
    titleEn: "Explaining science to everyone",
    summary: "Learn how to explain a hard idea with a good analogy.",
    summaryTr: "Zor bir kavramı benzetmeyle ve dürüstçe anlatmayı öğren.",
    glossary: {
      balloon: "balon",
      comparison: "benzetme",
      confuse: "kafasını karıştırmak",
      dots: "nokta",
      expands: "genişlemek",
      inflation: "şişme, genişleme",
      lie: "yalan",
      neither: "hiçbiri",
      spotting: "fark etmek",
      stretching: "esnemek",
      tidy: "derli toplu",
      universe: "evren",
      warning: "uyarı",
    },
    model: {
      contactName: "Physicist Marta",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "08:21",
          text: "I have to explain inflation of the universe to ten-year-olds. I've got a balloon.",
          textTr:
            "On yaşındakilere evrenin genişlemesini anlatmam gerekiyor. Bir balonum var.",
        },
        {
          id: "m2",
          sender: "me",
          time: "08:23",
          text: "The classic. Where does the comparison break down?",
          textTr: "Klasik yöntem. Benzetme nerede çöküyor?",
        },
        {
          id: "m3",
          sender: "them",
          time: "08:24",
          text: "A balloon has a centre and expands into the room. The universe does neither.",
          textTr:
            "Balonun bir merkezi vardır ve odaya doğru genişler. Evrende ikisi de yok.",
        },
        {
          id: "m4",
          sender: "me",
          time: "08:25",
          text: "Then tell them exactly that. Children love spotting where a grown-up's model fails.",
          textTr:
            "O zaman bunu aynen söyle. Çocuklar bir yetişkinin modelinin nerede aksadığını bulmaya bayılır.",
        },
        {
          id: "m5",
          sender: "them",
          time: "08:27",
          text: "You don't think it'll confuse them?",
          textTr: "Sence kafaları karışmaz mı?",
        },
        {
          id: "m6",
          sender: "me",
          time: "08:28",
          text: "Less than a tidy lie would. Give them the dots, the stretching, and one honest warning.",
          textTr:
            "Derli toplu bir yalandan daha az. Onlara noktaları, esnemeyi ve dürüst bir uyarı ver.",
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
            title: "Good explaining",
            titleTr: "İyi anlatım",
          },
          {
            id: "g2",
            title: "Poor explaining",
            titleTr: "Kötü anlatım",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "It's too complicated for you.",
            groupIndex: 1,
          },
          {
            id: "p2",
            text: "As is well known, space expands.",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "Here is where the model fails.",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "Imagine dots on a balloon.",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "Let's try it with string.",
            groupIndex: 0,
          },
          {
            id: "p6",
            text: "The metric tensor evolves.",
            groupIndex: 1,
          },
        ],
        hint: "Kötü anlatım dinleyiciyi küçümser veya terimlerle boğar.",
      },
      tips: [
        {
          en: "Choose a comparison from the reader's life.",
          tr: "Okurun hayatından bir benzetme seç.",
        },
        {
          en: "Say where the comparison stops working.",
          tr: "Benzetmenin nerede işlemediğini söyle.",
        },
        {
          en: "Introduce one new term at a time.",
          tr: "Her seferinde tek yeni terim tanıt.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What does 'break down' mean here?",
          options: ["stop being accurate", "cry suddenly", "need a mechanic"],
          correctIndex: 0,
          hint: "Benzetmenin geçerliliğini yitirmesi.",
        },
        {
          id: "t1-q2",
          prompt: "What is a 'tidy lie'?",
          options: [
            "a clean bedroom",
            "a very polite insult",
            "a neat but false simplification",
          ],
          correctIndex: 2,
          hint: "Kolay ama yanlış anlatım.",
        },
        {
          id: "t1-q3",
          prompt: "Why mention the model's limits?",
          options: [
            "It saves time in class.",
            "It prevents false ideas.",
            "It makes children sleepy.",
          ],
          correctIndex: 1,
          hint: "Dürüst uyarının amacı.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "Where does the balloon model fail?",
          options: [
            "Space has no centre, but a balloon does.",
            "It fails its driving test.",
            "In the shop next door.",
          ],
          correctIndex: 0,
          hint: "Sınırını açıkla.",
        },
        {
          id: "t2-q2",
          prompt: "Won't that confuse them?",
          options: [
            "They're confused about lunch.",
            "Less than a false picture would.",
            "Won't is a contraction.",
          ],
          correctIndex: 1,
          hint: "Dürüst anlatımı savun.",
        },
        {
          id: "t2-q3",
          prompt: "Should I use the word 'metric'?",
          options: [
            "A metre is long enough.",
            "Only if you explain it first.",
            "Use it as an umbrella.",
          ],
          correctIndex: 1,
          hint: "Terim kullanımına koşul koy.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["comparison", "breaks", "somewhere", "Every", "down"],
          answer: ["Every", "comparison", "breaks", "down", "somewhere"],
          hint: "Türkçesi: Her benzetme bir yerde çöker.",
        },
        {
          id: "t3-q2",
          words: ["balloon", "on", "a", "dots", "small", "Imagine"],
          answer: ["Imagine", "small", "dots", "on", "a", "balloon"],
          hint: "Türkçesi: Bir balonun üzerinde küçük noktalar hayal et.",
        },
        {
          id: "t3-q3",
          words: ["a", "one", "at", "term", "new", "time", "Introduce", "only"],
          answer: [
            "Introduce",
            "only",
            "one",
            "new",
            "term",
            "at",
            "a",
            "time",
          ],
          hint: "Türkçesi: Her seferinde yalnızca bir yeni terim tanıt.",
        },
      ],
    },
  },
  {
    id: "c1-writing-writing-believable-dialogue",
    level: "C1",
    title: "Diyalog yazmak",
    titleEn: "Writing believable dialogue",
    summary: "Learn how to write dialogue that sounds alive.",
    summaryTr: "Karakterlerin gerçekten konuştuğu diyaloglar yazmayı öğren.",
    glossary: {
      audience: "seyirci",
      brother: "erkek kardeş",
      catch: "kavramak",
      chair: "sandalye",
      grief: "keder",
      mean: "kastetmek",
      rarely: "nadiren",
      scene: "sahne",
      suppose: "sanmak",
      war: "savaş",
      whole: "koca, bütün",
    },
    model: {
      contactName: "Scriptwriter Paolo",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "11:12",
          text: "Here's my scene: 'As you know, brother, our father died ten years ago.'",
          textTr:
            "İşte sahnem: 'Bildiğin gibi kardeşim, babamız on yıl önce öldü.'",
        },
        {
          id: "m2",
          sender: "me",
          time: "11:14",
          text: "Why would he tell his brother something they both know?",
          textTr: "İkisinin de bildiği bir şeyi kardeşine neden söylesin?",
        },
        {
          id: "m3",
          sender: "them",
          time: "11:16",
          text: "For the audience, I suppose.",
          textTr: "Sanırım seyirci için.",
        },
        {
          id: "m4",
          sender: "me",
          time: "11:18",
          text: "They'll catch on. Try: 'You're sitting in his chair.' 'Somebody has to.'",
          textTr:
            "Onlar anlar. Şunu dene: 'Onun sandalyesinde oturuyorsun.' 'Birinin oturması lazım.'",
        },
        {
          id: "m5",
          sender: "them",
          time: "11:19",
          text: "Good grief. Six words, and there's a whole war in it.",
          textTr: "Aman Allah'ım. Birkaç sözcükte koca bir savaş var.",
        },
        {
          id: "m6",
          sender: "me",
          time: "11:21",
          text: "People rarely say what they mean. Let them talk about the chair.",
          textTr:
            "İnsanlar nadiren kastettiklerini söyler. Bırak sandalyeden konuşsunlar.",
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
            title: "Natural dialogue",
            titleTr: "Doğal diyalog",
          },
          {
            id: "g2",
            title: "Information dump",
            titleTr: "Bilgi yığma",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "As you know, he died in 2010.",
            groupIndex: 1,
          },
          {
            id: "p2",
            text: "I'm your sister, Clara, a doctor.",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "Somebody has to.",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "We've been poor since the fire.",
            groupIndex: 1,
          },
          {
            id: "p5",
            text: "You're sitting in his chair.",
            groupIndex: 0,
          },
          {
            id: "p6",
            text: "Did you eat?",
            groupIndex: 0,
          },
        ],
        hint: "Bilgi yığan replikler zaten bilineni açıklar.",
      },
      tips: [
        {
          en: "Let characters avoid the real subject.",
          tr: "Karakterlerin asıl konudan kaçmasına izin ver.",
        },
        {
          en: "Give each speaker a different rhythm.",
          tr: "Her konuşmacıya farklı bir ritim ver.",
        },
        {
          en: "Read the lines aloud.",
          tr: "Replikleri sesli oku.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What does 'catch on' mean?",
          options: ["understand", "become ill", "grab an object"],
          correctIndex: 0,
          hint: "Seyircinin durumu anlaması.",
        },
        {
          id: "t1-q2",
          prompt: "What is the chair really about?",
          options: [
            "who replaces the father",
            "a broken leg",
            "the price of furniture",
          ],
          correctIndex: 0,
          hint: "Nesnenin taşıdığı gerilimi düşün.",
        },
        {
          id: "t1-q3",
          prompt: "Which line hides a feeling?",
          options: [
            "The soup is getting cold.",
            "I am extremely jealous of you.",
            "I feel sad because you left.",
          ],
          correctIndex: 0,
          hint: "Duyguyu adıyla söylemeyeni seç.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "The audience needs this information.",
          options: [
            "Give them each a leaflet.",
            "Let them work it out from the chair.",
            "The audience is on the left.",
          ],
          correctIndex: 1,
          hint: "Dolaylı anlatımı öner.",
        },
        {
          id: "t2-q2",
          prompt: "My characters all sound the same.",
          options: [
            "Give one of them shorter sentences.",
            "They look different, though.",
            "Turn the volume down.",
          ],
          correctIndex: 0,
          hint: "Ritim farkı öner.",
        },
        {
          id: "t2-q3",
          prompt: "How do I show that she's angry?",
          options: [
            "Write 'angry' in red letters.",
            "Show her the exit.",
            "Let her wash the same plate twice.",
          ],
          correctIndex: 2,
          hint: "Davranışla göster.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["People", "what", "mean", "say", "rarely", "they"],
          answer: ["People", "rarely", "say", "what", "they", "mean"],
          hint: "Türkçesi: İnsanlar nadiren kastettiklerini söyler.",
        },
        {
          id: "t3-q2",
          words: ["You", "his", "in", "sitting", "chair", "are"],
          answer: ["You", "are", "sitting", "in", "his", "chair"],
          hint: "Türkçesi: Onun sandalyesinde oturuyorsun.",
        },
        {
          id: "t3-q3",
          words: ["different", "rhythm", "each", "speaker", "a", "Give"],
          answer: ["Give", "each", "speaker", "a", "different", "rhythm"],
          hint: "Türkçesi: Her konuşmacıya farklı bir ritim ver.",
        },
      ],
    },
  },
  {
    id: "c1-writing-making-a-text-flow",
    level: "C1",
    title: "Akıcılık ve bağlantı",
    titleEn: "Making a text flow",
    summary: "Learn how to link sentences from known to new information.",
    summaryTr: "Cümleleri bilinen bilgiden yeniye bağlamayı öğren.",
    glossary: {
      choppy: "kopuk",
      connectors: "bağlaç",
      dam: "baraj",
      flooded: "su altında bırakmak",
      glue: "yapıştırmak",
      mapped: "haritasını çıkarmak",
      margin: "kenar boşluğu",
      moreover: "dahası",
      single: "tek",
      touch: "değmek",
      tutor: "hoca",
      villages: "köy",
    },
    model: {
      contactName: "Writing Tutor",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "me",
          time: "08:45",
          text: "My tutor wrote 'choppy' in the margin, yet I've used however and moreover everywhere.",
          textTr:
            "Hocam kenara 'kopuk' yazmış, oysa her yerde however ve moreover kullandım.",
        },
        {
          id: "m2",
          sender: "them",
          time: "08:47",
          text: "Connectors can't glue together sentences that don't touch.",
          textTr: "Bağlaçlar birbirine değmeyen cümleleri yapıştıramaz.",
        },
        {
          id: "m3",
          sender: "me",
          time: "08:49",
          text: "What makes them touch, then?",
          textTr: "Peki onları ne birbirine değdirir?",
        },
        {
          id: "m4",
          sender: "them",
          time: "08:51",
          text: "Begin each sentence with something the last one ended on.",
          textTr: "Her cümleye bir öncekinin bittiği şeyle başla.",
        },
        {
          id: "m5",
          sender: "me",
          time: "08:52",
          text: "So: The city built a dam. The dam flooded three villages. Those villages had never been mapped.",
          textTr:
            "Yani: Şehir bir baraj yaptı. Baraj üç köyü su altında bıraktı. O köylerin haritası hiç çıkarılmamıştı.",
        },
        {
          id: "m6",
          sender: "them",
          time: "08:53",
          text: "See? Not a single however, and I couldn't stop reading.",
          textTr: "Gördün mü? Tek bir however yok ama okumayı bırakamadım.",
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
            title: "Real links",
            titleTr: "Gerçek bağlar",
          },
          {
            id: "g2",
            title: "Decorative connectors",
            titleTr: "Süs bağlaçları",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "those villages",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "moreover in every line",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "however with no contrast",
            groupIndex: 1,
          },
          {
            id: "p4",
            text: "furthermore without a reason",
            groupIndex: 1,
          },
          {
            id: "p5",
            text: "starting with known information",
            groupIndex: 0,
          },
          {
            id: "p6",
            text: "repeating a key noun",
            groupIndex: 0,
          },
        ],
        hint: "Süs bağlaçları anlam ilişkisi kurmadan kullanılır.",
      },
      tips: [
        {
          en: "Put known information first, new information last.",
          tr: "Bilineni başa, yeniyi sona koy.",
        },
        {
          en: "Use however only for a real contrast.",
          tr: "However'ı yalnızca gerçek bir karşıtlıkta kullan.",
        },
        {
          en: "Vary your sentence length.",
          tr: "Cümle uzunluğunu çeşitlendir.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What does a 'choppy' text feel like?",
          options: [
            "broken into unconnected pieces",
            "full of water",
            "very long and smooth",
          ],
          correctIndex: 0,
          hint: "Akıcı olmayan metin.",
        },
        {
          id: "t1-q2",
          prompt: "Which sentence best follows 'She found a key'?",
          options: [
            "The key opened nothing in the house.",
            "Moreover, it was Tuesday.",
            "Houses are often expensive.",
          ],
          correctIndex: 0,
          hint: "Önceki cümlenin son ögesiyle başlayanı seç.",
        },
        {
          id: "t1-q3",
          prompt: "When is 'however' justified?",
          options: [
            "when you need a comma",
            "when two ideas really contrast",
            "when a paragraph is short",
          ],
          correctIndex: 1,
          hint: "İpucu 2'ye bak.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "My tutor says my text is choppy.",
          options: [
            "Moreover, tutors are busy.",
            "Check how each sentence begins.",
            "Chop it into smaller pieces.",
          ],
          correctIndex: 1,
          hint: "Bağlantı noktasını göster.",
        },
        {
          id: "t2-q2",
          prompt: "Should I add more connectors?",
          options: [
            "Only where the logic needs them.",
            "Yes, one per word.",
            "Connect it to the printer.",
          ],
          correctIndex: 0,
          hint: "Ölçülü kullanımı öner.",
        },
        {
          id: "t2-q3",
          prompt: "How do I link these two sentences?",
          options: [
            "With a strong rope.",
            "Repeat the noun from the first one.",
            "They are not on speaking terms.",
          ],
          correctIndex: 1,
          hint: "Somut bir teknik ver.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["at", "information", "Put", "the", "the", "new", "end"],
          answer: ["Put", "the", "new", "information", "at", "the", "end"],
          hint: "Türkçesi: Yeni bilgiyi sona koy.",
        },
        {
          id: "t3-q2",
          words: ["small", "flooded", "villages", "The", "three", "dam"],
          answer: ["The", "dam", "flooded", "three", "small", "villages"],
          hint: "Türkçesi: Baraj üç küçük köyü su altında bıraktı.",
        },
        {
          id: "t3-q3",
          words: [
            "ideas",
            "together",
            "glue",
            "Connectors",
            "cannot",
            "separate",
          ],
          answer: [
            "Connectors",
            "cannot",
            "glue",
            "separate",
            "ideas",
            "together",
          ],
          hint: "Türkçesi: Bağlaçlar ayrı fikirleri yapıştıramaz.",
        },
      ],
    },
  },
  {
    id: "c1-writing-writing-an-open-letter",
    level: "C1",
    title: "Açık mektup",
    titleEn: "Writing an open letter",
    summary: "Learn how to write to one person while the public reads.",
    summaryTr: "İki okura birden seslenen açık mektup yazmayı öğren.",
    glossary: {
      addressing: "hitaben yazmak",
      airline: "havayolu",
      ashamed: "utanmış",
      audience: "okur kitlesi",
      board: "yönetim kurulu",
      civil: "medeni",
      compensate: "tazmin etmek",
      crew: "mürettebat",
      executive: "yönetici",
      forces: "zorlamak",
      passengers: "yolcu",
      pretend: "gibi yapmak",
      promise: "söz",
      promised: "söz",
    },
    model: {
      contactName: "Campaigner Ruth",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "11:42",
          text: "We're addressing an open letter to the airline's chief executive. She'll never read it, will she?",
          textTr:
            "Havayolunun genel müdürüne açık mektup yazıyoruz. Asla okumayacak, değil mi?",
        },
        {
          id: "m2",
          sender: "me",
          time: "11:43",
          text: "Possibly not. The real audience is her passengers and her board.",
          textTr: "Belki okumaz. Asıl okur, yolcuları ve yönetim kurulu.",
        },
        {
          id: "m3",
          sender: "them",
          time: "11:45",
          text: "So why pretend to write to her?",
          textTr: "Öyleyse neden ona yazıyormuş gibi yapalım?",
        },
        {
          id: "m4",
          sender: "me",
          time: "11:47",
          text: "Because it forces us to be civil, and it leaves her a way to say yes.",
          textTr:
            "Çünkü bizi medeni olmaya zorlar ve ona evet diyebileceği bir kapı bırakır.",
        },
        {
          id: "m5",
          sender: "them",
          time: "11:48",
          text: "I'd drafted 'You should be ashamed'.",
          textTr: "Ben 'Utanmalısınız' yazmıştım.",
        },
        {
          id: "m6",
          sender: "me",
          time: "11:50",
          text: "Try: In 2019 you promised to compensate the crew. We are writing to help you keep that promise.",
          textTr:
            "Şunu dene: 2019'da mürettebata tazminat sözü verdiniz. Bu sözü tutmanıza yardım etmek için yazıyoruz.",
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
            title: "Leaves a way out",
            titleTr: "Çıkış yolu bırakan",
          },
          {
            id: "g2",
            title: "Closes the door",
            titleTr: "Kapıyı kapatan",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "You could lead the industry.",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "You should be ashamed.",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "There is still time to act.",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "Nothing you do will be enough.",
            groupIndex: 1,
          },
          {
            id: "p5",
            text: "We will never forgive this.",
            groupIndex: 1,
          },
          {
            id: "p6",
            text: "We want to help you keep your word.",
            groupIndex: 0,
          },
        ],
        hint: "Kapıyı kapatan sözler karşı tarafa hareket alanı bırakmaz.",
      },
      tips: [
        {
          en: "Quote the person's own promises.",
          tr: "Kişinin kendi sözlerini alıntıla.",
        },
        {
          en: "Remember that two audiences are reading.",
          tr: "İki okur kitlesinin okuduğunu unutma.",
        },
        {
          en: "End with a demand and a date.",
          tr: "Bir talep ve tarihle bitir.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "Who is the real audience?",
          options: [
            "the chief executive alone",
            "the airline's pilots",
            "passengers and the board",
          ],
          correctIndex: 2,
          hint: "Mektubun gerçek hedef kitlesi.",
        },
        {
          id: "t1-q2",
          prompt: "What does 'civil' mean here?",
          options: ["urban", "polite", "military"],
          correctIndex: 1,
          hint: "Nezaketle ilgilidir.",
        },
        {
          id: "t1-q3",
          prompt: "Why quote her own promise?",
          options: [
            "It is hard for her to deny.",
            "It makes the letter shorter.",
            "It flatters the readers.",
          ],
          correctIndex: 0,
          hint: "Kendi sözüyle çelişmek istemez.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "She'll never read it.",
          options: [
            "She read it yesterday, then.",
            "Then post it to the moon.",
            "Her passengers will, and that matters.",
          ],
          correctIndex: 2,
          hint: "Asıl okuru hatırlat.",
        },
        {
          id: "t2-q2",
          prompt: "Can I write 'You should be ashamed'?",
          options: [
            "Yes, but in blue ink.",
            "It leaves her no room to act.",
            "Shame is a noun.",
          ],
          correctIndex: 1,
          hint: "Sonucunu açıkla.",
        },
        {
          id: "t2-q3",
          prompt: "How should we end?",
          options: [
            "The end justifies the font.",
            "With one demand and a clear date.",
            "We ended at six.",
          ],
          correctIndex: 1,
          hint: "Etkili bir kapanış öner.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["You", "made", "to", "a", "crew", "your", "promise"],
          answer: ["You", "made", "a", "promise", "to", "your", "crew"],
          hint: "Türkçesi: Mürettebatınıza bir söz verdiniz.",
        },
        {
          id: "t3-q2",
          words: ["enough", "is", "act", "to", "There", "still", "time"],
          answer: ["There", "is", "still", "enough", "time", "to", "act"],
          hint: "Türkçesi: Harekete geçmek için hâlâ yeterli zaman var.",
        },
        {
          id: "t3-q3",
          words: ["want", "you", "to", "word", "your", "keep", "help", "We"],
          answer: ["We", "want", "to", "help", "you", "keep", "your", "word"],
          hint: "Türkçesi: Sözünüzü tutmanıza yardım etmek istiyoruz.",
        },
      ],
    },
  },
  {
    id: "c1-writing-minutes-of-a-heated-meeting",
    level: "C1",
    title: "Gergin toplantının tutanağı",
    titleEn: "Minutes of a heated meeting",
    summary: "Learn how to record a heated discussion neutrally.",
    summaryTr: "Hararetli bir tartışmayı tarafsız dille kaydetmeyi öğren.",
    glossary: {
      correction: "düzeltme",
      exploded: "patlamak",
      lengthy: "uzun",
      merger: "birleşme",
      minutes: "tutanak",
      neutral: "tarafsız",
      objected: "itiraz etmek",
      objection: "itiraz",
      record: "kaydetmek",
      recorded: "kaydetmek",
      shouting: "bağırmak",
      slam: "sertçe vurmak",
      strongly: "şiddetle",
      sue: "dava açmak",
    },
    model: {
      contactName: "Board Secretary",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "08:58",
          text: "In yesterday's minutes you wrote that Mr Voss 'exploded'. He's asked for a correction.",
          textTr:
            "Dünkü tutanakta Bay Voss'un 'patladığını' yazmışsın. Düzeltme istedi.",
        },
        {
          id: "m2",
          sender: "me",
          time: "08:59",
          text: "He did slam the table. But I take the point: that's my reading, not a record.",
          textTr:
            "Masaya vurdu gerçi. Ama haklı: Bu bir kayıt değil, benim yorumum.",
        },
        {
          id: "m3",
          sender: "them",
          time: "09:01",
          text: "What would a neutral version look like?",
          textTr: "Tarafsız hâli nasıl olurdu?",
        },
        {
          id: "m4",
          sender: "me",
          time: "09:02",
          text: "Mr Voss strongly objected to the merger and asked that his objection be recorded.",
          textTr:
            "Bay Voss birleşmeye şiddetle karşı çıktı ve itirazının kayda geçirilmesini istedi.",
        },
        {
          id: "m5",
          sender: "them",
          time: "09:03",
          text: "And the ten minutes of shouting?",
          textTr: "Ya on dakikalık bağrışma?",
        },
        {
          id: "m6",
          sender: "me",
          time: "09:05",
          text: "A lengthy discussion followed. Anyone who was there will smile, and nobody can sue.",
          textTr:
            "Ardından uzun bir tartışma yaşandı. Orada olan gülümser, kimse de dava açamaz.",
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
            title: "Neutral record",
            titleTr: "Tarafsız kayıt",
          },
          {
            id: "g2",
            title: "Personal reading",
            titleTr: "Kişisel yorum",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "He strongly objected.",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "No agreement was reached.",
            groupIndex: 0,
          },
          {
            id: "p3",
            text: "She foolishly refused.",
            groupIndex: 1,
          },
          {
            id: "p4",
            text: "A lengthy discussion followed.",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "He exploded with rage.",
            groupIndex: 1,
          },
          {
            id: "p6",
            text: "The usual circus began.",
            groupIndex: 1,
          },
        ],
        hint: "Yorumlar duygu yüklü veya yargılayıcı sözcükler içerir.",
      },
      tips: [
        {
          en: "Record decisions, objections and votes.",
          tr: "Kararları, itirazları ve oyları kaydet.",
        },
        {
          en: "Use reporting verbs: stated, objected, proposed.",
          tr: "Aktarma fiilleri kullan: stated, objected, proposed.",
        },
        {
          en: "Leave out adverbs that judge.",
          tr: "Yargılayan zarfları çıkar.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What are 'minutes' here?",
          options: [
            "sixty seconds each",
            "an official record of a meeting",
            "small details",
          ],
          correctIndex: 1,
          hint: "Toplantı tutanağı.",
        },
        {
          id: "t1-q2",
          prompt: "Complete: He asked that his objection ___ recorded.",
          options: ["was being", "be", "is"],
          correctIndex: 1,
          hint: "Ask that yapısından sonra yalın biçim gelir.",
        },
        {
          id: "t1-q3",
          prompt: "What is the joke in 'a lengthy discussion'?",
          options: [
            "Nobody spoke at all.",
            "It politely hides the shouting.",
            "The meeting was very short.",
          ],
          correctIndex: 1,
          hint: "Örtmeceyi fark et.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "Mr Voss wants a correction.",
          options: [
            "He should correct his table.",
            "I'll replace 'exploded' with 'objected'.",
            "It was correct on Monday.",
          ],
          correctIndex: 1,
          hint: "Tarafsız sözcük öner.",
        },
        {
          id: "t2-q2",
          prompt: "How do I record the shouting?",
          options: [
            "With a tape measure.",
            "In capital letters.",
            "Say that a lengthy discussion followed.",
          ],
          correctIndex: 2,
          hint: "Nötr bir ifade ver.",
        },
        {
          id: "t2-q3",
          prompt: "Was an agreement reached?",
          options: [
            "No, the vote was postponed.",
            "It was out of reach on the shelf.",
            "They agreed to disagree with lunch.",
          ],
          correctIndex: 0,
          hint: "Sonucu kaydet.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["followed", "very", "lengthy", "A", "discussion", "then"],
          answer: ["A", "very", "lengthy", "discussion", "then", "followed"],
          hint: "Türkçesi: Ardından çok uzun bir tartışma yaşandı.",
        },
        {
          id: "t3-q2",
          words: ["the", "He", "to", "objected", "merger", "strongly"],
          answer: ["He", "strongly", "objected", "to", "the", "merger"],
          hint: "Türkçesi: Birleşmeye şiddetle karşı çıktı.",
        },
        {
          id: "t3-q3",
          words: ["Monday", "reached", "agreement", "was", "on", "No"],
          answer: ["No", "agreement", "was", "reached", "on", "Monday"],
          hint: "Türkçesi: Pazartesi günü bir anlaşmaya varılamadı.",
        },
      ],
    },
  },
  {
    id: "c1-writing-writing-a-resignation-letter",
    level: "C1",
    title: "İstifa mektubu",
    titleEn: "Writing a resignation letter",
    summary: "Learn how to resign without burning bridges.",
    summaryTr: "Köprüleri yakmadan istifa mektubu yazmayı öğren.",
    glossary: {
      decades: "on yıl",
      delete: "silmek",
      effect: "geçerlilik",
      exit: "çıkış",
      explaining: "açıklamak",
      file: "dosya",
      genuine: "içten",
      hand: "devretmek",
      management: "yönetim",
      offer: "teklif",
      post: "görev",
      resign: "istifa etmek",
      wonderful: "harika",
    },
    model: {
      contactName: "Mentor Gail",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "me",
          time: "08:11",
          text: "I've written three pages explaining why I'm leaving. It felt wonderful.",
          textTr:
            "Neden ayrıldığımı anlatan üç sayfa yazdım. Harika hissettirdi.",
        },
        {
          id: "m2",
          sender: "them",
          time: "08:12",
          text: "I'm sure. Now delete them and write four sentences.",
          textTr: "Eminim. Şimdi onları sil ve dört cümle yaz.",
        },
        {
          id: "m3",
          sender: "me",
          time: "08:14",
          text: "But they ought to know what the management is like!",
          textTr: "Ama yönetimin nasıl olduğunu bilmeleri gerek!",
        },
        {
          id: "m4",
          sender: "them",
          time: "08:16",
          text: "Say it in the exit interview, if at all. The letter stays in your file for decades.",
          textTr:
            "Söyleyeceksen çıkış görüşmesinde söyle. Mektup on yıllarca dosyanda kalır.",
        },
        {
          id: "m5",
          sender: "me",
          time: "08:17",
          text: "Fine: I am writing to resign from my post, with effect from 30 June.",
          textTr:
            "Peki: 30 Haziran itibarıyla görevimden istifa ettiğimi bildirmek için yazıyorum.",
        },
        {
          id: "m6",
          sender: "them",
          time: "08:19",
          text: "Then one genuine thank-you and an offer to hand things over. Done.",
          textTr: "Sonra içten bir teşekkür ve işleri devretme teklifi. Bitti.",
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
            title: "In the letter",
            titleTr: "Mektupta",
          },
          {
            id: "g2",
            title: "Not in the letter",
            titleTr: "Mektupta olmaması gereken",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "a genuine thank-you",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "complaints about your boss",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "gossip about colleagues",
            groupIndex: 1,
          },
          {
            id: "p4",
            text: "your new salary",
            groupIndex: 1,
          },
          {
            id: "p5",
            text: "an offer to hand over",
            groupIndex: 0,
          },
          {
            id: "p6",
            text: "the date you leave",
            groupIndex: 0,
          },
        ],
        hint: "Kalıcı bir belgede şikâyet ve dedikoduya yer verilmez.",
      },
      tips: [
        {
          en: "State the final date clearly.",
          tr: "Son günü açıkça belirt.",
        },
        {
          en: "Assume that anyone may read it one day.",
          tr: "Bir gün herkesin okuyabileceğini varsay.",
        },
        {
          en: "Find one thing you can thank them for sincerely.",
          tr: "İçtenlikle teşekkür edebileceğin bir şey bul.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What does 'burn bridges' mean?",
          options: [
            "travel by river",
            "destroy a relationship for good",
            "leave at high speed",
          ],
          correctIndex: 1,
          hint: "İlişkileri geri dönülmez biçimde bozmak.",
        },
        {
          id: "t1-q2",
          prompt: "What does 'with effect from 30 June' mean?",
          options: [
            "before that date",
            "because of June",
            "starting on that date",
          ],
          correctIndex: 2,
          hint: "Geçerlilik tarihini bildirir.",
        },
        {
          id: "t1-q3",
          prompt: "Where should criticism go, if anywhere?",
          options: [
            "on the office door",
            "in the exit interview",
            "in the letter",
          ],
          correctIndex: 1,
          hint: "Mentorun önerisini hatırla.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "But they need to hear the truth!",
          options: [
            "Then tell them in person, calmly.",
            "The truth is on page two.",
            "Hear, hear!",
          ],
          correctIndex: 0,
          hint: "Uygun bir kanal öner.",
        },
        {
          id: "t2-q2",
          prompt: "How long should the letter be?",
          options: [
            "Until 30 June.",
            "Four or five sentences at most.",
            "About the size of a door.",
          ],
          correctIndex: 1,
          hint: "Uzunluk öner.",
        },
        {
          id: "t2-q3",
          prompt: "I can't think of anything to thank them for.",
          options: [
            "Perhaps a colleague who taught you something.",
            "Then thank the lift.",
            "Thank you for telling me.",
          ],
          correctIndex: 0,
          hint: "İçten bir teşekkür bulmaya yardım et.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["resign", "from", "post", "my", "am", "I", "to", "writing"],
          answer: ["I", "am", "writing", "to", "resign", "from", "my", "post"],
          hint: "Türkçesi: Görevimden istifa etmek için yazıyorum.",
        },
        {
          id: "t3-q2",
          words: [
            "file",
            "for",
            "years",
            "your",
            "letter",
            "stays",
            "The",
            "in",
          ],
          answer: [
            "The",
            "letter",
            "stays",
            "in",
            "your",
            "file",
            "for",
            "years",
          ],
          hint: "Türkçesi: Mektup yıllarca dosyanda kalır.",
        },
        {
          id: "t3-q3",
          words: ["clearly", "your", "final", "State", "day", "working"],
          answer: ["State", "your", "final", "working", "day", "clearly"],
          hint: "Türkçesi: Son iş gününü açıkça belirt.",
        },
      ],
    },
  },
  {
    id: "c1-writing-using-rhetorical-devices",
    level: "C1",
    title: "Üçlü yapı ve tekrar",
    titleEn: "Using rhetorical devices",
    summary: "Learn how to use repetition and triplets with restraint.",
    summaryTr: "Tekrar ve üçlemeyi etkili ama ölçülü kullanmayı öğren.",
    glossary: {
      advert: "reklam",
      campaign: "kampanya",
      chant: "slogan atmak",
      fees: "ücret",
      improvements: "iyileştirme",
      items: "öge",
      lifts: "yükseltmek",
      limps: "aksamak",
      line: "cümle",
      louder: "gür",
      match: "uymak",
      shape: "biçim",
    },
    model: {
      contactName: "Debate Coach Anand",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "11:57",
          text: "Your campaign line reads: We want change, improvements and also lower fees. It just sits there.",
          textTr:
            "Kampanya cümlen şöyle: We want change, improvements and also lower fees. Hiç etkisi yok.",
        },
        {
          id: "m2",
          sender: "me",
          time: "11:59",
          text: "It limps, doesn't it? The three items don't match.",
          textTr: "Aksıyor, değil mi? Üç öge birbirine uymuyor.",
        },
        {
          id: "m3",
          sender: "them",
          time: "12:01",
          text: "So make them match.",
          textTr: "O zaman uydur.",
        },
        {
          id: "m4",
          sender: "me",
          time: "12:03",
          text: "Lower fees. Longer hours. Louder voices.",
          textTr: "Lower fees. Longer hours. Louder voices.",
        },
        {
          id: "m5",
          sender: "them",
          time: "12:04",
          text: "Now you could chant it. Why does it work?",
          textTr: "Şimdi slogan olarak atılabilir. Neden işe yarıyor?",
        },
        {
          id: "m6",
          sender: "me",
          time: "12:06",
          text: "Same shape, same sound, and the last one lifts it. Any more, though, and it becomes an advert.",
          textTr:
            "Aynı yapı, aynı ses ve sonuncusu yükseltiyor. Ama fazlası reklama dönüşür.",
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
            title: "Parallel",
            titleTr: "Paralel yapı",
          },
          {
            id: "g2",
            title: "Not parallel",
            titleTr: "Paralel olmayan yapı",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "fewer cars, cleaner air",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "We came, we listened, we acted.",
            groupIndex: 0,
          },
          {
            id: "p3",
            text: "We want change and lower the fees.",
            groupIndex: 1,
          },
          {
            id: "p4",
            text: "Lower fees. Longer hours.",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "cheap, quick and it tastes good",
            groupIndex: 1,
          },
          {
            id: "p6",
            text: "She likes running and to swim.",
            groupIndex: 1,
          },
        ],
        hint: "Paralel yapılarda ögeler aynı dil bilgisi biçimindedir.",
      },
      tips: [
        {
          en: "Give every item the same grammar.",
          tr: "Her ögeye aynı dil bilgisi yapısını ver.",
        },
        {
          en: "Put the strongest item last.",
          tr: "En güçlü ögeyi sona koy.",
        },
        {
          en: "Use one device per paragraph at most.",
          tr: "Paragraf başına en fazla bir söz sanatı kullan.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "Which version is parallel?",
          options: [
            "to read, thinking and action",
            "to read, to think, to act",
            "reading, to think, act",
          ],
          correctIndex: 1,
          hint: "Üç ögenin aynı biçimde olmasına bak.",
        },
        {
          id: "t1-q2",
          prompt: "What does 'it limps' suggest about the line?",
          options: [
            "It is too short.",
            "Its rhythm is uneven.",
            "It is about a sick man.",
          ],
          correctIndex: 1,
          hint: "Ritmin aksaması.",
        },
        {
          id: "t1-q3",
          prompt: "What happens if you overuse devices?",
          options: [
            "The text sounds like an advert.",
            "The grammar becomes wrong.",
            "The text becomes a contract.",
          ],
          correctIndex: 0,
          hint: "Son mesajdaki uyarıya bak.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "This line just sits there.",
          options: [
            "Offer it a chair.",
            "Let's give all three items the same shape.",
            "It should stand in line.",
          ],
          correctIndex: 1,
          hint: "Paralellik öner.",
        },
        {
          id: "t2-q2",
          prompt: "Where should the strongest point go?",
          options: [
            "At the end, where it echoes.",
            "Behind the stage.",
            "In the strongest box.",
          ],
          correctIndex: 0,
          hint: "Yerleşimi belirt.",
        },
        {
          id: "t2-q3",
          prompt: "Can I add four more triplets?",
          options: [
            "Add them to the bill.",
            "One is enough for a paragraph.",
            "Triplets are hard to raise.",
          ],
          correctIndex: 1,
          hint: "Ölçülü olmayı öner.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["the", "Give", "every", "grammar", "same", "item"],
          answer: ["Give", "every", "item", "the", "same", "grammar"],
          hint: "Türkçesi: Her ögeye aynı dil bilgisi yapısını ver.",
        },
        {
          id: "t3-q2",
          words: ["last", "item", "should", "line", "lift", "the", "The"],
          answer: ["The", "last", "item", "should", "lift", "the", "line"],
          hint: "Türkçesi: Son öge cümleyi yükseltmeli.",
        },
        {
          id: "t3-q3",
          words: ["The", "not", "items", "do", "match", "three"],
          answer: ["The", "three", "items", "do", "not", "match"],
          hint: "Türkçesi: Üç öge birbirine uymuyor.",
        },
      ],
    },
  },
  {
    id: "c1-writing-writing-a-profile",
    level: "C1",
    title: "Portre yazısı",
    titleEn: "Writing a profile",
    summary: "Learn how to write a profile built on observation.",
    summaryTr: "Bir insanı tek bir sahneyle tanıtan portre yazmayı öğren.",
    glossary: {
      admirable: "takdire değer",
      automatic: "otomatik",
      brass: "pirinç (metal)",
      entire: "bütün",
      handle: "kol",
      interviewed: "görüşme yapmak",
      keeper: "bekçi",
      lighthouse: "deniz feneri",
      mouth: "ağız",
      polished: "parlatmak",
      quotations: "alıntı",
      whole: "tüm",
    },
    model: {
      contactName: "Magazine Editor Sol",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "10:08",
          text: "You interviewed the lighthouse keeper for two hours. Why is the piece all quotations?",
          textTr:
            "Deniz feneri bekçisiyle iki saat görüştün. Yazı neden baştan sona alıntı?",
        },
        {
          id: "m2",
          sender: "me",
          time: "10:10",
          text: "I didn't want to put words in his mouth.",
          textTr: "Söylemediği şeyleri ona mal etmek istemedim.",
        },
        {
          id: "m3",
          sender: "them",
          time: "10:11",
          text: "Admirable, but what did you see?",
          textTr: "Takdire değer ama ne gördün?",
        },
        {
          id: "m4",
          sender: "me",
          time: "10:12",
          text: "He polished the same brass handle the entire time, though the light went automatic in 1998.",
          textTr:
            "Işık 1998'de otomatiğe geçmiş olmasına rağmen hep aynı pirinç kolu parlattı.",
        },
        {
          id: "m5",
          sender: "them",
          time: "10:14",
          text: "And you left that out? It's the whole man!",
          textTr: "Ve bunu yazmadın mı? Adamın ta kendisi bu!",
        },
        {
          id: "m6",
          sender: "me",
          time: "10:15",
          text: "I'll open with the handle, then, and keep only his three best lines.",
          textTr: "O zaman kolla başlar, en iyi üç sözünü tutarım.",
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
            title: "Observed detail",
            titleTr: "Gözleme dayalı ayrıntı",
          },
          {
            id: "g2",
            title: "General label",
            titleTr: "Genel etiket",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "His coat had one odd button.",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "She is a busy person.",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "He is a real character.",
            groupIndex: 1,
          },
          {
            id: "p4",
            text: "He polished the brass handle.",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "She never finished her tea.",
            groupIndex: 0,
          },
          {
            id: "p6",
            text: "He is a dedicated man.",
            groupIndex: 1,
          },
        ],
        hint: "Etiketler gördüğünü değil, vardığın yargıyı söyler.",
      },
      tips: [
        {
          en: "Watch what people do while they talk.",
          tr: "İnsanlar konuşurken ne yaptıklarını izle.",
        },
        {
          en: "Keep only quotes that nobody else could say.",
          tr: "Yalnızca başkasının söyleyemeyeceği sözleri tut.",
        },
        {
          en: "Let one image represent the person.",
          tr: "Tek bir imge kişiyi temsil etsin.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What does 'put words in his mouth' mean?",
          options: [
            "claim he said things he didn't",
            "feed him politely",
            "help him to speak clearly",
          ],
          correctIndex: 0,
          hint: "Söylenmemiş sözleri birine atfetmek.",
        },
        {
          id: "t1-q2",
          prompt: "Why does the handle matter?",
          options: [
            "It explains how lights work.",
            "It shows devotion without naming it.",
            "It proves he was lazy.",
          ],
          correctIndex: 1,
          hint: "Eylemin anlattığı özelliği düşün.",
        },
        {
          id: "t1-q3",
          prompt: "Which quote would you keep?",
          options: [
            "Yes, that's correct.",
            "I still wake when the fog comes.",
            "The weather was fine.",
          ],
          correctIndex: 1,
          hint: "Yalnızca ona özgü olan sözü seç.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "The piece is all quotations.",
          options: [
            "All right, close quotes.",
            "Quotations are free today.",
            "I'll add what I saw him do.",
          ],
          correctIndex: 2,
          hint: "Gözlem eklemeyi öner.",
        },
        {
          id: "t2-q2",
          prompt: "What did you notice?",
          options: [
            "Two hours, roughly.",
            "He kept polishing a useless handle.",
            "I noticed your notice.",
          ],
          correctIndex: 1,
          hint: "Somut bir gözlem ver.",
        },
        {
          id: "t2-q3",
          prompt: "Is he a dedicated man?",
          options: [
            "Dead certain, yes.",
            "He dedicated a song to me.",
            "Show it, and you won't need to say it.",
          ],
          correctIndex: 2,
          hint: "Göstererek anlatmayı öner.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["while", "talk", "what", "they", "do", "people", "Watch"],
          answer: ["Watch", "what", "people", "do", "while", "they", "talk"],
          hint: "Türkçesi: İnsanlar konuşurken ne yaptıklarını izle.",
        },
        {
          id: "t3-q2",
          words: ["same", "polished", "the", "for", "handle", "hours", "He"],
          answer: ["He", "polished", "the", "same", "handle", "for", "hours"],
          hint: "Türkçesi: Saatlerce aynı kolu parlattı.",
        },
        {
          id: "t3-q3",
          words: ["brass", "will", "open", "the", "handle", "I", "with"],
          answer: ["I", "will", "open", "with", "the", "brass", "handle"],
          hint: "Türkçesi: Pirinç kolla başlayacağım.",
        },
      ],
    },
  },
  {
    id: "c1-writing-writing-satire",
    level: "C1",
    title: "Hiciv yazısı",
    titleEn: "Writing satire",
    summary: "Learn how to write satire that aims at the right target.",
    summaryTr:
      "Bir uygulamayı mantığını uç noktaya taşıyarak hicvetmeyi öğren.",
    glossary: {
      absurd: "saçma",
      angle: "yaklaşım",
      council: "belediye meclisi",
      feeding: "beslemek",
      fined: "ceza kesmek",
      invented: "uydurmak",
      logic: "mantık",
      mock: "alay etmek",
      official: "yetkili",
      permits: "izin",
      pigeons: "güvercin",
      residence: "oturma",
      target: "hedef",
    },
    model: {
      contactName: "Satire Desk",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "16:36",
          text: "The council has fined a man for feeding pigeons. We need a satirical piece by six.",
          textTr:
            "Belediye güvercin besleyen bir adama ceza kesmiş. Altıya kadar bir hiciv yazısı lazım.",
        },
        {
          id: "m2",
          sender: "me",
          time: "16:37",
          text: "Let's not mock him. The target is the rule.",
          textTr: "Onunla alay etmeyelim. Hedef kuralın kendisi.",
        },
        {
          id: "m3",
          sender: "them",
          time: "16:38",
          text: "So what's the angle?",
          textTr: "Peki yaklaşımımız ne olsun?",
        },
        {
          id: "m4",
          sender: "me",
          time: "16:40",
          text: "We take their logic seriously: Council Demands Pigeons Apply for Residence Permits.",
          textTr:
            "Mantıklarını ciddiye alırız: Belediye Güvercinlerden Oturma İzni İstiyor.",
        },
        {
          id: "m5",
          sender: "them",
          time: "16:42",
          text: "Ha! With a quote from an official?",
          textTr: "Ha! Bir yetkiliden alıntıyla mı?",
        },
        {
          id: "m6",
          sender: "me",
          time: "16:44",
          text: "An invented one, clearly absurd: Birds who are born here have until Friday.",
          textTr:
            "Uydurma ve apaçık saçma bir alıntı: Burada doğan kuşların cumaya kadar süresi var.",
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
            title: "Fair targets",
            titleTr: "Uygun hedefler",
          },
          {
            id: "g2",
            title: "Unfair targets",
            titleTr: "Uygun olmayan hedefler",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "a powerful official",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "people with no power",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "a ridiculous rule",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "an empty slogan",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "someone's accent",
            groupIndex: 1,
          },
          {
            id: "p6",
            text: "the fined old man",
            groupIndex: 1,
          },
        ],
        hint: "Hiciv güçlüyü hedef alır, güçsüzü değil.",
      },
      tips: [
        {
          en: "Aim upwards, at power.",
          tr: "Yukarıyı, gücü hedef al.",
        },
        {
          en: "Push the real logic one step too far.",
          tr: "Gerçek mantığı bir adım öteye taşı.",
        },
        {
          en: "Make sure it can't be mistaken for news.",
          tr: "Haberle karıştırılamayacağından emin ol.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "How does this satire work?",
          options: [
            "It follows silly logic to the end.",
            "It insults the old man.",
            "It reports the facts exactly.",
          ],
          correctIndex: 0,
          hint: "Mantığı uç noktaya taşımak.",
        },
        {
          id: "t1-q2",
          prompt: "Why must the quote be clearly absurd?",
          options: [
            "so the council pays",
            "so nobody thinks it is real",
            "so the piece is longer",
          ],
          correctIndex: 1,
          hint: "Yanıltmaktan kaçınmak için.",
        },
        {
          id: "t1-q3",
          prompt: "What does 'the angle' mean here?",
          options: [
            "a kind of fish hook",
            "a corner of the room",
            "the approach to the story",
          ],
          correctIndex: 2,
          hint: "Konuya yaklaşım.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "Shall we make fun of the old man?",
          options: [
            "He makes his own fun.",
            "Yes, he's got no money.",
            "No, the rule is the real joke.",
          ],
          correctIndex: 2,
          hint: "Doğru hedefi göster.",
        },
        {
          id: "t2-q2",
          prompt: "What's the angle?",
          options: [
            "Ninety degrees, I'd say.",
            "Pigeons now need residence permits.",
            "From the window seat.",
          ],
          correctIndex: 1,
          hint: "Mizahi yaklaşımı söyle.",
        },
        {
          id: "t2-q3",
          prompt: "Could readers think it's true?",
          options: [
            "Truth is out of season.",
            "Not if the quote is absurd enough.",
            "They think on Sundays.",
          ],
          correctIndex: 1,
          hint: "Önlemi belirt.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["target", "joke", "rule", "the", "The", "of", "the", "is"],
          answer: ["The", "target", "of", "the", "joke", "is", "the", "rule"],
          hint: "Türkçesi: Şakanın hedefi kuralın kendisi.",
        },
        {
          id: "t3-q2",
          words: ["Pigeons", "now", "must", "permits", "apply", "for"],
          answer: ["Pigeons", "must", "now", "apply", "for", "permits"],
          hint: "Türkçesi: Güvercinler artık izin başvurusu yapmalı.",
        },
        {
          id: "t3-q3",
          words: ["one", "logic", "too", "Push", "step", "their", "far"],
          answer: ["Push", "their", "logic", "one", "step", "too", "far"],
          hint: "Türkçesi: Mantıklarını bir adım öteye taşı.",
        },
      ],
    },
  },
  {
    id: "c1-writing-drafting-a-joint-statement",
    level: "C1",
    title: "Ortak açıklama",
    titleEn: "Drafting a joint statement",
    summary: "Learn how to draft a statement both sides can sign.",
    summaryTr: "Anlaşamayan iki taraf için ortak metin yazmayı öğren.",
    glossary: {
      adjective: "sıfat",
      almost: "neredeyse",
      both: "ikisi de",
      deadlocked: "tıkanmak",
      drop: "atmak",
      parties: "taraf",
      productive: "verimli",
      progress: "ilerleme",
      sign: "imzalamak",
      statement: "açıklama",
      whatsoever: "hiçbir şekilde",
    },
    model: {
      contactName: "Union Negotiator Petra",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "08:20",
          text: "They want 'productive talks' in the statement. We made no progress whatsoever.",
          textTr:
            "Açıklamada 'verimli görüşmeler' yazılmasını istiyorlar. Hiçbir ilerleme kaydetmedik.",
        },
        {
          id: "m2",
          sender: "me",
          time: "08:22",
          text: "And you'd like 'failed talks', which they'd never sign.",
          textTr:
            "Siz de 'başarısız görüşmeler' istiyorsunuz, onlar da bunu asla imzalamaz.",
        },
        {
          id: "m3",
          sender: "them",
          time: "08:23",
          text: "So we're deadlocked over an adjective.",
          textTr: "Yani bir sıfat yüzünden tıkandık.",
        },
        {
          id: "m4",
          sender: "me",
          time: "08:24",
          text: "Drop the adjective: The parties met on Tuesday and will meet again on Friday.",
          textTr:
            "Sıfatı atın: Taraflar salı günü görüştü ve cuma günü yeniden görüşecek.",
        },
        {
          id: "m5",
          sender: "them",
          time: "08:26",
          text: "It says almost nothing.",
          textTr: "Neredeyse hiçbir şey söylemiyor.",
        },
        {
          id: "m6",
          sender: "me",
          time: "08:28",
          text: "It says that you're both still in the room, which is the only news there is.",
          textTr:
            "İkinizin de hâlâ masada olduğunu söylüyor; tek haber de bu zaten.",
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
            title: "Both can sign",
            titleTr: "İkisinin de imzalayabileceği",
          },
          {
            id: "g2",
            title: "One side only",
            titleTr: "Yalnız bir tarafın imzalayacağı",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "Differences remain on pay.",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "The talks were a disgrace.",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "The union made absurd demands.",
            groupIndex: 1,
          },
          {
            id: "p4",
            text: "Talks will resume on Friday.",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "Management finally gave in.",
            groupIndex: 1,
          },
          {
            id: "p6",
            text: "The parties met on Tuesday.",
            groupIndex: 0,
          },
        ],
        hint: "Yargı içermeyen, doğrulanabilir cümleler ortak imzaya uygundur.",
      },
      tips: [
        {
          en: "Remove adjectives that judge.",
          tr: "Yargı bildiren sıfatları çıkar.",
        },
        {
          en: "Record facts both sides accept.",
          tr: "İki tarafın da kabul ettiği olguları yaz.",
        },
        {
          en: "Mention the next step to show movement.",
          tr: "İlerlemeyi göstermek için sonraki adımı belirt.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What does 'deadlocked' mean?",
          options: [
            "unable to move forward",
            "tired to death",
            "locked in a room",
          ],
          correctIndex: 0,
          hint: "Görüşmenin tıkanması.",
        },
        {
          id: "t1-q2",
          prompt: "Why does dropping the adjective help?",
          options: [
            "The statement becomes funnier.",
            "Adjectives are not allowed in law.",
            "Neither side has to accept a judgement.",
          ],
          correctIndex: 2,
          hint: "Anlaşmazlığın kaynağını düşün.",
        },
        {
          id: "t1-q3",
          prompt: "Which line admits conflict neutrally?",
          options: [
            "Everything went brilliantly.",
            "They refuse to be reasonable.",
            "Differences remain on pay.",
          ],
          correctIndex: 2,
          hint: "Suçlamadan anlaşmazlığı belirten cümle.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "They'll never sign 'failed talks'.",
          options: [
            "Then let's leave the adjective out.",
            "Sign language is useful.",
            "They can fail alone.",
          ],
          correctIndex: 0,
          hint: "Çözüm öner.",
        },
        {
          id: "t2-q2",
          prompt: "It says almost nothing.",
          options: [
            "Then read it louder.",
            "Nothing said it first.",
            "It says you're still talking.",
          ],
          correctIndex: 2,
          hint: "Metnin değerini göster.",
        },
        {
          id: "t2-q3",
          prompt: "How should the statement end?",
          options: [
            "With the date of the next meeting.",
            "With a firework display.",
            "It ends the dispute for ever.",
          ],
          correctIndex: 0,
          hint: "Sonraki adımı ekle.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["parties", "meet", "The", "again", "will", "on", "Friday"],
          answer: ["The", "parties", "will", "meet", "again", "on", "Friday"],
          hint: "Türkçesi: Taraflar cuma günü yeniden görüşecek.",
        },
        {
          id: "t3-q2",
          words: ["on", "subject", "the", "remain", "differences", "Serious"],
          answer: ["Serious", "differences", "remain", "on", "the", "subject"],
          hint: "Türkçesi: Bu konuda ciddi görüş ayrılıkları sürüyor.",
        },
        {
          id: "t3-q3",
          words: ["from", "the", "statement", "the", "adjective", "Drop"],
          answer: ["Drop", "the", "adjective", "from", "the", "statement"],
          hint: "Türkçesi: Açıklamadan sıfatı çıkar.",
        },
      ],
    },
  },
  {
    id: "c1-writing-writing-an-inclusive-style-guide",
    level: "C1",
    title: "Kapsayıcı dil rehberi",
    titleEn: "Writing an inclusive style guide",
    summary: "Learn how to write guidance on inclusive language.",
    summaryTr: "Kapsayıcı dili gerekçeleriyle anlatan rehber yazmayı öğren.",
    glossary: {
      advise: "tavsiye etmek",
      banned: "yasaklamak",
      bans: "yasaklamak",
      breed: "doğurmak",
      characteristic: "özellik",
      disagrees: "anlaşamamak",
      guide: "rehber",
      honestly: "dürüstçe",
      principle: "ilke",
      relevant: "ilgili",
      resentment: "hoşnutsuzluk",
      staff: "çalışanlar",
      term: "terim",
      terms: "terim",
    },
    model: {
      contactName: "Style Guide Team",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "14:09",
          text: "Page one of our guide is a list of forty banned words. Staff are already joking about it.",
          textTr:
            "Rehberimizin ilk sayfası kırk yasaklı sözcükten oluşuyor. Çalışanlar şimdiden dalga geçiyor.",
        },
        {
          id: "m2",
          sender: "me",
          time: "14:10",
          text: "Bans breed resentment. What if we explained the principle and gave examples?",
          textTr:
            "Yasaklar hoşnutsuzluk doğurur. İlkeyi açıklayıp örnek versek?",
        },
        {
          id: "m3",
          sender: "them",
          time: "14:11",
          text: "What principle, exactly?",
          textTr: "Tam olarak hangi ilke?",
        },
        {
          id: "m4",
          sender: "me",
          time: "14:13",
          text: "Mention a characteristic only if it's relevant, and use the terms people choose for themselves.",
          textTr:
            "Bir özelliği yalnızca konuyla ilgiliyse belirtin ve insanların kendileri için seçtiği terimleri kullanın.",
        },
        {
          id: "m5",
          sender: "them",
          time: "14:14",
          text: "And when a group itself disagrees about a term?",
          textTr: "Ya bir topluluk terim üzerinde kendi içinde anlaşamıyorsa?",
        },
        {
          id: "m6",
          sender: "me",
          time: "14:16",
          text: "Say so honestly, and advise people to ask. A guide needn't have the last word.",
          textTr:
            "Bunu dürüstçe söyleyin ve sormayı önerin. Rehberin son sözü söylemesi gerekmez.",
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
            title: "Guides that work",
            titleTr: "İşe yarayan rehberler",
          },
          {
            id: "g2",
            title: "Guides that annoy",
            titleTr: "Rahatsız eden rehberler",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "admit uncertainty",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "pretend language never changes",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "explain the reason",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "threaten staff",
            groupIndex: 1,
          },
          {
            id: "p5",
            text: "give before-and-after examples",
            groupIndex: 0,
          },
          {
            id: "p6",
            text: "list forty banned words",
            groupIndex: 1,
          },
        ],
        hint: "Baskı ve yasak rehberi itici kılar.",
      },
      tips: [
        {
          en: "Give reasons, not only rules.",
          tr: "Yalnızca kural değil, gerekçe de ver.",
        },
        {
          en: "Show a rewritten example for each point.",
          tr: "Her madde için yeniden yazılmış bir örnek göster.",
        },
        {
          en: "Update the guide, because language moves.",
          tr: "Rehberi güncelle, çünkü dil değişir.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What does 'breed resentment' mean?",
          options: ["cause hidden anger", "raise animals", "improve teamwork"],
          correctIndex: 0,
          hint: "Yasakların doğurduğu tepki.",
        },
        {
          id: "t1-q2",
          prompt: "When should you mention someone's age?",
          options: [
            "when it matters to the story",
            "in every headline",
            "never, in any text",
          ],
          correctIndex: 0,
          hint: "İlkeyi hatırla: konuyla ilgililik.",
        },
        {
          id: "t1-q3",
          prompt: "What should a guide do about disputed terms?",
          options: [
            "leave a blank page",
            "choose one and ban the rest",
            "admit the dispute and advise asking",
          ],
          correctIndex: 2,
          hint: "Son mesajdaki öneri.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "Staff are joking about the list.",
          options: [
            "Let's replace it with reasons and examples.",
            "Then ban jokes as well.",
            "The list is funny in French.",
          ],
          correctIndex: 0,
          hint: "Daha iyi bir yaklaşım öner.",
        },
        {
          id: "t2-q2",
          prompt: "Is this detail relevant?",
          options: [
            "It's a relative of mine.",
            "It's an elephant.",
            "If not, let's leave it out.",
          ],
          correctIndex: 2,
          hint: "İlkeyi uygula.",
        },
        {
          id: "t2-q3",
          prompt: "What if the term changes next year?",
          options: [
            "Terms and conditions apply.",
            "We'll change the year.",
            "Then we'll update the guide.",
          ],
          correctIndex: 2,
          hint: "Güncellemeyi öner.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["A", "have", "the", "needn't", "guide", "last", "word"],
          answer: ["A", "guide", "needn't", "have", "the", "last", "word"],
          hint: "Türkçesi: Bir rehberin son sözü söylemesi gerekmez.",
        },
        {
          id: "t3-q2",
          words: [
            "for",
            "terms",
            "Use",
            "choose",
            "the",
            "people",
            "themselves",
          ],
          answer: [
            "Use",
            "the",
            "terms",
            "people",
            "choose",
            "for",
            "themselves",
          ],
          hint: "Türkçesi: İnsanların kendileri için seçtiği terimleri kullan.",
        },
        {
          id: "t3-q3",
          words: ["rule", "behind", "the", "Explain", "every", "reason"],
          answer: ["Explain", "the", "reason", "behind", "every", "rule"],
          hint: "Türkçesi: Her kuralın ardındaki nedeni açıkla.",
        },
      ],
    },
  },
  {
    id: "c1-writing-writing-an-obituary",
    level: "C1",
    title: "Anma yazısı",
    titleEn: "Writing an obituary",
    summary: "Learn how to write an honest obituary.",
    summaryTr: "Bir yaşamı övgüye boğmadan anlatan anma yazısı yazmayı öğren.",
    glossary: {
      accounts: "anlatı",
      affectionate: "şefkatli",
      brilliant: "parlak",
      conductor: "orkestra şefi",
      daughter: "kız evlat",
      feared: "korkmak",
      fools: "aptal",
      lethal: "öldürücü",
      print: "baskı",
      prizes: "ödül",
      splendid: "muhteşem",
      suffer: "tahammül etmek",
      supplied: "sağlamak",
    },
    model: {
      contactName: "Obituaries Editor",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "09:53",
          text: "Your piece on the conductor reads like a list of prizes. Who was she?",
          textTr: "Orkestra şefi hakkındaki yazın ödül listesi gibi. Kimdi o?",
        },
        {
          id: "m2",
          sender: "me",
          time: "09:55",
          text: "Brilliant, by all accounts, and rather feared. Can one say that about the dead?",
          textTr:
            "Herkese göre parlak ve epey korkulan biri. Ölülerin ardından bu söylenebilir mi?",
        },
        {
          id: "m3",
          sender: "them",
          time: "09:57",
          text: "One can, if it's true and kindly put.",
          textTr: "Doğruysa ve incelikle söylenirse, evet.",
        },
        {
          id: "m4",
          sender: "me",
          time: "09:59",
          text: "She did not suffer fools, and she kept a list of who they were.",
          textTr:
            "Aptallara tahammülü yoktu ve kim olduklarının listesini tutardı.",
        },
        {
          id: "m5",
          sender: "them",
          time: "10:00",
          text: "Splendid! That's affectionate and lethal at once.",
          textTr: "Muhteşem! Hem şefkatli hem öldürücü.",
        },
        {
          id: "m6",
          sender: "me",
          time: "10:02",
          text: "Her daughter supplied it. I'll check that she's happy to see it in print.",
          textTr:
            "Bunu kızı söyledi. Basılmasından memnun olup olmadığını sorayım.",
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
            title: "Brings a life to mind",
            titleTr: "Bir yaşamı canlandıran",
          },
          {
            id: "g2",
            title: "Merely lists",
            titleTr: "Yalnızca sıralayan",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "He sang while repairing clocks.",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "She held several positions.",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "He was born in 1931.",
            groupIndex: 1,
          },
          {
            id: "p4",
            text: "She kept a list of fools.",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "Her pupils still imitate her cough.",
            groupIndex: 0,
          },
          {
            id: "p6",
            text: "She won twelve prizes.",
            groupIndex: 1,
          },
        ],
        hint: "Canlandıran cümleler kişiyi gözünün önüne getirir.",
      },
      tips: [
        {
          en: "Include one flaw, gently phrased.",
          tr: "Nazikçe ifade edilmiş bir kusur ekle.",
        },
        {
          en: "Check every fact twice.",
          tr: "Her bilgiyi iki kez denetle.",
        },
        {
          en: "Ask the family about sensitive lines.",
          tr: "Hassas cümleleri aileye sor.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What does 'did not suffer fools' mean?",
          options: [
            "never felt any pain",
            "was impatient with stupid people",
            "was always surrounded by friends",
          ],
          correctIndex: 1,
          hint: "Tahammülsüzlüğü anlatan bir deyim.",
        },
        {
          id: "t1-q2",
          prompt: "What does 'by all accounts' mean?",
          options: [
            "for several reasons",
            "according to everyone",
            "in every bank",
          ],
          correctIndex: 1,
          hint: "Herkesin söylediğine göre.",
        },
        {
          id: "t1-q3",
          prompt: "Why include a flaw?",
          options: [
            "It makes the person believable.",
            "It punishes the family.",
            "It fills an empty space.",
          ],
          correctIndex: 0,
          hint: "Yalnızca övgünün eksik bıraktığı şey.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "Can we say she was feared?",
          options: [
            "Yes, if it's true and gently put.",
            "She was afraid of us, too.",
            "Fear is a four-letter word.",
          ],
          correctIndex: 0,
          hint: "Koşulunu belirt.",
        },
        {
          id: "t2-q2",
          prompt: "It reads like a list of prizes.",
          options: [
            "I'll add a story from her daughter.",
            "Read it from the bottom.",
            "First prize is a lovely one.",
          ],
          correctIndex: 0,
          hint: "Canlandırma öner.",
        },
        {
          id: "t2-q3",
          prompt: "Has the family seen this line?",
          options: [
            "I'll ring them before we print it.",
            "It was a long line.",
            "The family is in the photo.",
          ],
          correctIndex: 0,
          hint: "Sorumlu davran.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["a", "She", "of", "long", "kept", "fools", "list"],
          answer: ["She", "kept", "a", "long", "list", "of", "fools"],
          hint: "Türkçesi: Uzun bir aptallar listesi tutardı.",
        },
        {
          id: "t3-q2",
          words: ["and", "gently", "one", "flaw", "it", "Include", "phrase"],
          answer: ["Include", "one", "flaw", "and", "phrase", "it", "gently"],
          hint: "Türkçesi: Bir kusur ekle ve nazikçe ifade et.",
        },
        {
          id: "t3-q3",
          words: ["still", "pupils", "Her", "imitate", "her", "cough"],
          answer: ["Her", "pupils", "still", "imitate", "her", "cough"],
          hint: "Türkçesi: Öğrencileri hâlâ onun öksürüğünü taklit eder.",
        },
      ],
    },
  },
  {
    id: "c1-writing-writing-a-policy-brief",
    level: "C1",
    title: "Politika önerisi",
    titleEn: "Writing a policy brief",
    summary: "Learn how to turn research into workable advice.",
    summaryTr: "Araştırmayı uygulanabilir öneriye dönüştürmeyi öğren.",
    glossary: {
      authority: "idare",
      bossy: "buyurgan",
      brief: "kısa rapor",
      demand: "talep",
      fares: "bilet ücreti",
      flag: "dikkat çekmek",
      largely: "büyük ölçüde",
      mind: "rahatsız olmak",
      officials: "yetkili",
      offset: "dengelemek",
      recommends: "önermek",
      roughly: "yaklaşık",
      transport: "ulaşım",
      trial: "deneme",
    },
    model: {
      contactName: "Think Tank Lead",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "17:35",
          text: "Your brief on night buses recommends that 'more should be done'. By whom?",
          textTr:
            "Gece otobüsleriyle ilgili raporunda 'daha fazlası yapılmalı' öneriliyor. Kim tarafından?",
        },
        {
          id: "m2",
          sender: "me",
          time: "17:36",
          text: "The transport authority. I was trying not to sound bossy.",
          textTr:
            "Ulaşım idaresi tarafından. Buyurgan görünmemeye çalışıyordum.",
        },
        {
          id: "m3",
          sender: "them",
          time: "17:37",
          text: "Officials don't mind being told; they mind being told nothing useful.",
          textTr:
            "Yetkililer kendilerine bir şey söylenmesine kızmaz, işe yarar bir şey söylenmemesine kızar.",
        },
        {
          id: "m4",
          sender: "me",
          time: "17:39",
          text: "Then: The authority should run line 7 until 3 a.m. for a six-month trial.",
          textTr:
            "O hâlde: İdare, 7 numaralı hattı altı aylık deneme süresince gece 3'e kadar çalıştırmalıdır.",
        },
        {
          id: "m5",
          sender: "them",
          time: "17:40",
          text: "Cost?",
          textTr: "Maliyeti?",
        },
        {
          id: "m6",
          sender: "me",
          time: "17:42",
          text: "Roughly 90,000, largely offset by fares. And I'll flag what we don't know: demand in winter.",
          textTr:
            "Yaklaşık 90.000, büyük bölümü biletlerle karşılanır. Bilmediğimizi de belirteceğim: kışın talep.",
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
            title: "Actionable",
            titleTr: "Uygulanabilir",
          },
          {
            id: "g2",
            title: "Not actionable",
            titleTr: "Uygulanamaz",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "Review the results in June.",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "Transport must be better.",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "Publish passenger numbers monthly.",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "Stakeholders need to engage.",
            groupIndex: 1,
          },
          {
            id: "p5",
            text: "Run line 7 until 3 a.m.",
            groupIndex: 0,
          },
          {
            id: "p6",
            text: "More should be done.",
            groupIndex: 1,
          },
        ],
        hint: "Uygulanabilir önerilerde kimin ne yapacağı ve zamanı bellidir.",
      },
      tips: [
        {
          en: "Name who should act, and by when.",
          tr: "Kimin, ne zamana kadar harekete geçeceğini yaz.",
        },
        {
          en: "Give the cost before you are asked.",
          tr: "Sorulmadan önce maliyeti belirt.",
        },
        {
          en: "Flag what remains unknown.",
          tr: "Bilinmeyenleri belirt.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What does 'offset' mean here?",
          options: ["added to", "hidden from", "balanced by"],
          correctIndex: 2,
          hint: "Gelirin gideri dengelemesi.",
        },
        {
          id: "t1-q2",
          prompt: "Why 'flag' the unknowns?",
          options: [
            "It decorates the page.",
            "It earns the reader's trust.",
            "It hides the cost.",
          ],
          correctIndex: 1,
          hint: "Dürüstlüğün etkisi.",
        },
        {
          id: "t1-q3",
          prompt: "Which recommendation names an actor?",
          options: [
            "Drivers ought to be better trained.",
            "The council should train the drivers.",
            "Training is regarded as useful.",
          ],
          correctIndex: 1,
          hint: "Eylemi yapanı söyleyen cümle.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "By whom should it be done?",
          options: [
            "By the transport authority.",
            "By far the best option.",
            "Whom is quite formal.",
          ],
          correctIndex: 0,
          hint: "Sorumluyu belirt.",
        },
        {
          id: "t2-q2",
          prompt: "What will it cost?",
          options: [
            "The costume was cheaper.",
            "About 90,000, mostly covered by fares.",
            "It's worth its weight in buses.",
          ],
          correctIndex: 1,
          hint: "Maliyeti açıkla.",
        },
        {
          id: "t2-q3",
          prompt: "What don't we know yet?",
          options: [
            "The bus driver's birthday.",
            "We know what we don't.",
            "How many people will use it in winter.",
          ],
          correctIndex: 2,
          hint: "Belirsizliği dürüstçe belirt.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["and", "act", "Name", "who", "by", "when", "should"],
          answer: ["Name", "who", "should", "act", "and", "by", "when"],
          hint: "Türkçesi: Kimin ne zamana kadar harekete geçeceğini belirt.",
        },
        {
          id: "t3-q2",
          words: ["trial", "authority", "short", "The", "run", "a", "should"],
          answer: ["The", "authority", "should", "run", "a", "short", "trial"],
          hint: "Türkçesi: İdare kısa bir deneme yapmalıdır.",
        },
        {
          id: "t3-q3",
          words: ["the", "Fares", "offset", "largely", "cost", "would"],
          answer: ["Fares", "would", "largely", "offset", "the", "cost"],
          hint: "Türkçesi: Biletler maliyeti büyük ölçüde karşılardı.",
        },
      ],
    },
  },
];
