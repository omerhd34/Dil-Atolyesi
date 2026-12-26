import type { WritingSection } from "@/data/writings/types";

export const b2WritingSections: WritingSection[] = [
  {
    id: "b2-writing-a-formal-complaint",
    level: "B2",
    title: "Resmî şikâyet mektubu",
    titleEn: "A formal complaint",
    summary: "Learn how to write an effective formal complaint.",
    summaryTr: "Bir şirkete sonuç odaklı resmî şikâyet yazmayı öğren.",
    glossary: {
      alternative: "alternatif",
      cancelled: "iptal etmek",
      compensation: "tazminat",
      dissatisfaction: "memnuniyetsizlik",
      express: "ifade etmek",
      notice: "önceden haber",
      outline: "özetlemek",
      respond: "yanıt vermek",
      therefore: "bu nedenle",
      whatsoever: "hiçbir şekilde",
      within: "içinde",
    },
    model: {
      contactName: "Northline Rail",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "me",
          time: "09:56",
          text: "I am writing to express my dissatisfaction with the service I received on 3 May.",
          textTr:
            "3 Mayıs'ta aldığım hizmetten duyduğum memnuniyetsizliği bildirmek için yazıyorum.",
        },
        {
          id: "m2",
          sender: "them",
          time: "09:57",
          text: "We are sorry to hear this. Could you outline what went wrong?",
          textTr:
            "Bunu duyduğumuza üzüldük. Neyin ters gittiğini özetleyebilir misiniz?",
        },
        {
          id: "m3",
          sender: "me",
          time: "09:59",
          text: "The train was cancelled without notice, and as a result I missed a connecting flight.",
          textTr:
            "Tren haber verilmeden iptal edildi, bu yüzden aktarmalı uçuşumu kaçırdım.",
        },
        {
          id: "m4",
          sender: "them",
          time: "10:00",
          text: "Did our staff offer you any alternative?",
          textTr: "Personelimiz size bir alternatif sundu mu?",
        },
        {
          id: "m5",
          sender: "me",
          time: "10:01",
          text: "None whatsoever. I would therefore expect full compensation for the ticket.",
          textTr:
            "Hiçbir şekilde. Bu nedenle bilet için tam tazminat bekliyorum.",
        },
        {
          id: "m6",
          sender: "them",
          time: "10:03",
          text: "Thank you for the details. We will respond formally within ten working days.",
          textTr:
            "Ayrıntılar için teşekkürler. On iş günü içinde resmî olarak yanıt vereceğiz.",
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
            title: "Stating the problem",
            titleTr: "Sorunu belirtme",
          },
          {
            id: "g2",
            title: "Demanding a solution",
            titleTr: "Çözüm talep etme",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "I missed my connecting flight.",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "I expect full compensation.",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "Please respond within ten days.",
            groupIndex: 1,
          },
          {
            id: "p4",
            text: "The train was cancelled without notice.",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "I would like a written apology.",
            groupIndex: 1,
          },
          {
            id: "p6",
            text: "No alternative was offered.",
            groupIndex: 0,
          },
        ],
        hint: "Çözüm talepleri şirketin gelecekte yapması gerekeni söyler.",
      },
      tips: [
        {
          en: "State your purpose in the first sentence.",
          tr: "Amacını ilk cümlede belirt.",
        },
        {
          en: "Link events with as a result and therefore.",
          tr: "Olayları as a result ve therefore ile bağla.",
        },
        {
          en: "Avoid emotional language; let the facts speak.",
          tr: "Duygusal dilden kaçın, olgular konuşsun.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "Which sentence has the right tone?",
          options: [
            "I'm kind of annoyed, you know?",
            "Your trains are an absolute joke.",
            "I am writing to express my dissatisfaction.",
          ],
          correctIndex: 2,
          hint: "Resmî ve ölçülü bir dil ara.",
        },
        {
          id: "t1-q2",
          prompt: "What does 'compensation' mean here?",
          options: [
            "an official ticket",
            "money paid for a loss",
            "a new train timetable",
          ],
          correctIndex: 1,
          hint: "Zararın karşılanmasıyla ilgilidir.",
        },
        {
          id: "t1-q3",
          prompt: "Complete: No help was offered. ___, I expect a refund.",
          options: ["Although", "Whereas", "Therefore"],
          correctIndex: 2,
          hint: "Sonuç bildiren bağlaç gerekir.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "Could you outline what went wrong?",
          options: [
            "It went right past the station.",
            "The train was cancelled without notice.",
            "I drew the outline in pencil.",
          ],
          correctIndex: 1,
          hint: "Olayı kısaca açıkla.",
        },
        {
          id: "t2-q2",
          prompt: "Were you offered an alternative?",
          options: [
            "No, none whatsoever.",
            "Yes, but nothing at all.",
            "No, I offered it to them.",
          ],
          correctIndex: 0,
          hint: "Kendisiyle çelişmeyen cevabı seç.",
        },
        {
          id: "t2-q3",
          prompt: "We will respond within ten days.",
          options: [
            "You responded to the wrong train.",
            "Ten days are in a week.",
            "Thank you, I look forward to your reply.",
          ],
          correctIndex: 2,
          hint: "Resmî bir kapanış yap.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["like", "I", "apology", "full", "written", "a", "would"],
          answer: ["I", "would", "like", "a", "full", "written", "apology"],
          hint: "Türkçesi: Tam bir yazılı özür istiyorum.",
        },
        {
          id: "t3-q2",
          words: [
            "The",
            "train",
            "cancelled",
            "notice",
            "was",
            "without",
            "any",
          ],
          answer: [
            "The",
            "train",
            "was",
            "cancelled",
            "without",
            "any",
            "notice",
          ],
          hint: "Türkçesi: Tren hiç haber verilmeden iptal edildi.",
        },
        {
          id: "t3-q3",
          words: [
            "I",
            "compensation",
            "for",
            "the",
            "expect",
            "full",
            "ticket",
          ],
          answer: [
            "I",
            "expect",
            "full",
            "compensation",
            "for",
            "the",
            "ticket",
          ],
          hint: "Türkçesi: Bilet için tam tazminat bekliyorum.",
        },
      ],
    },
  },
  {
    id: "b2-writing-polishing-a-cover-letter",
    level: "B2",
    title: "Ön yazı taslağı",
    titleEn: "Polishing a cover letter",
    summary: "Learn how to make a cover letter stand out.",
    summaryTr: "Ön yazıyı klişelerden arındırıp güçlendirmeyi öğren.",
    glossary: {
      bakery: "fırın",
      challenges: "zorluk",
      claiming: "iddia etmek",
      delivery: "teslimat",
      focus: "odaklanmak",
      handling: "ilgilenmek",
      marketing: "pazarlama",
      mention: "söz etmek",
      pressure: "baskı",
      proves: "kanıtlamak",
      recruiters: "işe alımcı",
      transferable: "aktarılabilir",
      value: "değer",
    },
    model: {
      contactName: "Career Coach Lena",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "me",
          time: "14:12",
          text: "Could you look at my opening? I am a hard-working person who loves challenges.",
          textTr:
            "Girişime bakabilir misiniz? Zorlukları seven, çalışkan biriyim.",
        },
        {
          id: "m2",
          sender: "them",
          time: "14:14",
          text: "It's fine, but recruiters read that line fifty times a day.",
          textTr:
            "Fena değil ama işe alımcılar o cümleyi günde elli kez okuyor.",
        },
        {
          id: "m3",
          sender: "me",
          time: "14:15",
          text: "How about this: Last year I cut delivery times by a third at a family bakery.",
          textTr:
            "Peki bu: Geçen yıl bir aile fırınında teslimat süresini üçte bir azalttım.",
        },
        {
          id: "m4",
          sender: "them",
          time: "14:16",
          text: "Much stronger! It proves your value instead of claiming it.",
          textTr: "Çok daha güçlü! Değerini iddia etmek yerine kanıtlıyor.",
        },
        {
          id: "m5",
          sender: "me",
          time: "14:18",
          text: "Should I mention that I have no experience in marketing?",
          textTr: "Pazarlama deneyimim olmadığını belirtmeli miyim?",
        },
        {
          id: "m6",
          sender: "them",
          time: "14:20",
          text: "Focus on transferable skills, such as handling customers under pressure.",
          textTr:
            "Baskı altında müşteriyle ilgilenmek gibi aktarılabilir becerilere odaklan.",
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
            title: "Empty phrases",
            titleTr: "İçi boş ifadeler",
          },
          {
            id: "g2",
            title: "Concrete evidence",
            titleTr: "Somut kanıtlar",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "I trained six new assistants.",
            groupIndex: 1,
          },
          {
            id: "p2",
            text: "I love challenges.",
            groupIndex: 0,
          },
          {
            id: "p3",
            text: "I cut delivery times by a third.",
            groupIndex: 1,
          },
          {
            id: "p4",
            text: "I'm a hard-working person.",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "I'm a real team player.",
            groupIndex: 0,
          },
          {
            id: "p6",
            text: "Sales rose after my campaign.",
            groupIndex: 1,
          },
        ],
        hint: "Kanıtlar sayı veya ölçülebilir bir sonuç içerir.",
      },
      tips: [
        {
          en: "Replace adjectives with results.",
          tr: "Sıfatların yerine sonuçları koy.",
        },
        {
          en: "Match your skills to the job description.",
          tr: "Becerilerini iş tanımıyla eşleştir.",
        },
        {
          en: "Keep the letter under one page.",
          tr: "Mektubu bir sayfanın altında tut.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What is a 'transferable skill'?",
          options: [
            "one that is useful in many jobs",
            "one that you cannot teach",
            "one that you have forgotten",
          ],
          correctIndex: 0,
          hint: "Başka bir alana taşınabilen beceri.",
        },
        {
          id: "t1-q2",
          prompt: "Which sentence is the most convincing?",
          options: [
            "I trained six new assistants.",
            "People say that I am nice.",
            "I am extremely good at everything.",
          ],
          correctIndex: 0,
          hint: "Ölçülebilir bilgi içereni seç.",
        },
        {
          id: "t1-q3",
          prompt: "Complete: I cut costs ___ a third.",
          options: ["with", "of", "by"],
          correctIndex: 2,
          hint: "Değişim miktarını bildiren sözcük.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "Your opening sounds like a cliche.",
          options: [
            "I'll open the window, then.",
            "I'll add a real result instead.",
            "Thank you, I love cliches.",
          ],
          correctIndex: 1,
          hint: "Metni düzeltmeyi öner.",
        },
        {
          id: "t2-q2",
          prompt: "What did you achieve in that job?",
          options: [
            "I achieved it on foot.",
            "My job was near the bakery.",
            "I cut delivery times by a third.",
          ],
          correctIndex: 2,
          hint: "Bir başarı yaz.",
        },
        {
          id: "t2-q3",
          prompt: "Should I mention my weak points?",
          options: [
            "Focus on what you can offer.",
            "Points are given at the end.",
            "Yes, weak coffee is awful.",
          ],
          correctIndex: 0,
          hint: "Olumlu bir strateji öner.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["by", "a", "I", "delivery", "third", "cut", "times"],
          answer: ["I", "cut", "delivery", "times", "by", "a", "third"],
          hint: "Türkçesi: Teslimat süresini üçte bir azalttım.",
        },
        {
          id: "t3-q2",
          words: ["your", "on", "most", "skills", "relevant", "Focus"],
          answer: ["Focus", "on", "your", "most", "relevant", "skills"],
          hint: "Türkçesi: En ilgili becerilerine odaklan.",
        },
        {
          id: "t3-q3",
          words: ["I", "new", "trained", "six", "assistants", "shop"],
          answer: ["I", "trained", "six", "new", "shop", "assistants"],
          hint: "Türkçesi: Altı yeni mağaza görevlisi yetiştirdim.",
        },
      ],
    },
  },
  {
    id: "b2-writing-negotiating-a-salary-offer",
    level: "B2",
    title: "Maaş pazarlığı",
    titleEn: "Negotiating a salary offer",
    summary: "Learn how to negotiate a job offer in writing.",
    summaryTr: "Bir iş teklifini yazılı olarak pazarlık etmeyi öğren.",
    glossary: {
      budget: "bütçe",
      contract: "sözleşme",
      discuss: "konuşmak",
      figure: "rakam",
      given: "göz önüne alınca",
      limited: "sınırlı",
      offer: "teklif etmek",
      pleased: "memnun",
      position: "pozisyon",
      provided: "koşuluyla",
      raise: "gündeme getirmek",
      review: "gözden geçirmek",
      thrilled: "çok heyecanlı",
    },
    model: {
      contactName: "HR Manager Paula",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "11:39",
          text: "We are pleased to offer you the position at 32,000 pounds a year.",
          textTr:
            "Size yıllık 32.000 pound ile bu pozisyonu sunmaktan memnuniyet duyarız.",
        },
        {
          id: "m2",
          sender: "me",
          time: "11:40",
          text: "Thank you, I'm thrilled about the role. May I raise one point before accepting?",
          textTr:
            "Teşekkür ederim, bu görev beni heyecanlandırıyor. Kabul etmeden önce bir konuyu açabilir miyim?",
        },
        {
          id: "m3",
          sender: "them",
          time: "11:41",
          text: "Of course. What would you like to discuss?",
          textTr: "Tabii. Neyi konuşmak istersiniz?",
        },
        {
          id: "m4",
          sender: "me",
          time: "11:43",
          text: "Given my five years of experience, I was hoping for something closer to 36,000.",
          textTr:
            "Beş yıllık deneyimimi göz önüne alınca 36.000'e yakın bir rakam umuyordum.",
        },
        {
          id: "m5",
          sender: "them",
          time: "11:44",
          text: "Our budget is limited, but we could review the figure after six months.",
          textTr:
            "Bütçemiz sınırlı ama rakamı altı ay sonra gözden geçirebiliriz.",
        },
        {
          id: "m6",
          sender: "me",
          time: "11:45",
          text: "I'd be happy with that, provided that it is written into the contract.",
          textTr: "Sözleşmeye yazılması koşuluyla bundan memnun olurum.",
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
            title: "Showing enthusiasm",
            titleTr: "İsteklilik gösterme",
          },
          {
            id: "g2",
            title: "Setting conditions",
            titleTr: "Koşul belirleme",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "I'm thrilled about the role.",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "on condition that I can work remotely",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "It's an exciting opportunity.",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "as long as we review it later",
            groupIndex: 1,
          },
          {
            id: "p5",
            text: "provided that it's in the contract",
            groupIndex: 1,
          },
          {
            id: "p6",
            text: "I'd love to join the team.",
            groupIndex: 0,
          },
        ],
        hint: "Koşullar provided, as long as veya condition ile kurulur.",
      },
      tips: [
        {
          en: "Thank them before you negotiate.",
          tr: "Pazarlıktan önce teşekkür et.",
        },
        {
          en: "Base your figure on evidence.",
          tr: "Rakamını kanıta dayandır.",
        },
        {
          en: "Get every promise in writing.",
          tr: "Her sözü yazılı olarak al.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What does 'provided that' mean?",
          options: ["even though", "as soon as possible", "only if"],
          correctIndex: 2,
          hint: "Koşul bildirir.",
        },
        {
          id: "t1-q2",
          prompt: "Why ask for it in the contract?",
          options: [
            "Contracts are always free.",
            "A written promise is safer.",
            "It makes the letter longer.",
          ],
          correctIndex: 1,
          hint: "İpucu 3'e bak.",
        },
        {
          id: "t1-q3",
          prompt: "Which request sounds professional?",
          options: [
            "I was hoping for something closer to 36,000.",
            "Pay me more or I'm gone.",
            "32,000? You must be joking.",
          ],
          correctIndex: 0,
          hint: "Dolaylı ve saygılı bir dil ara.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "What would you like to discuss?",
          options: [
            "The starting salary, if I may.",
            "The disc is on the table.",
            "I discussed it with my dog.",
          ],
          correctIndex: 0,
          hint: "Konuyu nazikçe aç.",
        },
        {
          id: "t2-q2",
          prompt: "Our budget is limited.",
          options: [
            "Could we review it after six months?",
            "My patience is limited too.",
            "Then I'll limit your budget.",
          ],
          correctIndex: 0,
          hint: "Uzlaşma yolu öner.",
        },
        {
          id: "t2-q3",
          prompt: "We could review it later.",
          options: [
            "I reviewed the film as well.",
            "Later is a comparative.",
            "That works, if it's in the contract.",
          ],
          correctIndex: 2,
          hint: "Koşullu olarak kabul et.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["before", "May", "I", "one", "accepting", "raise", "point"],
          answer: ["May", "I", "raise", "one", "point", "before", "accepting"],
          hint: "Türkçesi: Kabul etmeden önce bir konuyu açabilir miyim?",
        },
        {
          id: "t3-q2",
          words: ["limited", "year", "is", "this", "Our", "budget"],
          answer: ["Our", "budget", "is", "limited", "this", "year"],
          hint: "Türkçesi: Bu yıl bütçemiz sınırlı.",
        },
        {
          id: "t3-q3",
          words: ["role", "new", "about", "thrilled", "I'm", "the"],
          answer: ["I'm", "thrilled", "about", "the", "new", "role"],
          hint: "Türkçesi: Yeni görev beni çok heyecanlandırıyor.",
        },
      ],
    },
  },
  {
    id: "b2-writing-giving-feedback-on-a-draft",
    level: "B2",
    title: "Yapıcı geri bildirim",
    titleEn: "Giving feedback on a draft",
    summary: "Learn how to comment on a colleague's draft tactfully.",
    summaryTr: "Bir iş arkadaşının taslağını kırmadan değerlendirmeyi öğren.",
    glossary: {
      analysis: "analiz",
      appears: "görünmek",
      background: "arka plan",
      finding: "bulgu",
      honest: "dürüst",
      introduction: "giriş",
      miss: "gözden kaçırmak",
      particularly: "özellikle",
      perhaps: "belki",
      section: "bölüm",
      shorten: "kısaltmak",
      thorough: "kapsamlı",
    },
    model: {
      contactName: "Teammate Jonas",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "18:14",
          text: "Here's my report. Be honest, what do you think?",
          textTr: "İşte raporum. Dürüst ol, ne düşünüyorsun?",
        },
        {
          id: "m2",
          sender: "me",
          time: "18:16",
          text: "The analysis is really thorough. The section on young customers is particularly strong.",
          textTr:
            "Analiz gerçekten kapsamlı. Özellikle genç müşterilerle ilgili bölüm güçlü.",
        },
        {
          id: "m3",
          sender: "them",
          time: "18:18",
          text: "I can feel a 'but' coming.",
          textTr: "Bir 'ama' geliyor gibi.",
        },
        {
          id: "m4",
          sender: "me",
          time: "18:20",
          text: "A small one! The main finding only appears on page nine, so readers might miss it.",
          textTr:
            "Ufak bir tane! Ana bulgu ancak dokuzuncu sayfada çıkıyor, okuyucu gözden kaçırabilir.",
        },
        {
          id: "m5",
          sender: "them",
          time: "18:22",
          text: "Good point. Should I move it to the introduction?",
          textTr: "Haklısın. Girişe mi taşısam?",
        },
        {
          id: "m6",
          sender: "me",
          time: "18:23",
          text: "I would, and perhaps you could shorten the background a little.",
          textTr:
            "Ben olsam taşırdım, belki arka planı da biraz kısaltabilirsin.",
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
            title: "Specific praise",
            titleTr: "Belirli övgü",
          },
          {
            id: "g2",
            title: "Gentle criticism",
            titleTr: "Yumuşak eleştiri",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "The analysis is thorough.",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "Perhaps you could shorten it.",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "Readers might miss it.",
            groupIndex: 1,
          },
          {
            id: "p4",
            text: "Your charts are easy to read.",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "It may need another example.",
            groupIndex: 1,
          },
          {
            id: "p6",
            text: "This section is particularly strong.",
            groupIndex: 0,
          },
        ],
        hint: "Might, perhaps ve may eleştiriyi yumuşatır.",
      },
      tips: [
        {
          en: "Praise something specific, not everything.",
          tr: "Her şeyi değil, belirli bir şeyi öv.",
        },
        {
          en: "Describe the effect on the reader.",
          tr: "Okuyucu üzerindeki etkiyi anlat.",
        },
        {
          en: "Offer a solution with each criticism.",
          tr: "Her eleştiriyle birlikte bir çözüm sun.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What does 'thorough' mean?",
          options: [
            "short and simple",
            "complete and careful",
            "passing from side to side",
          ],
          correctIndex: 1,
          hint: "Ayrıntılı bir çalışmayı över.",
        },
        {
          id: "t1-q2",
          prompt: "Which comment is the most helpful?",
          options: [
            "It's good, I guess.",
            "Something about it feels off.",
            "Move the main finding to page one.",
          ],
          correctIndex: 2,
          hint: "Yapılacak işi açıkça söyleyen yorumu seç.",
        },
        {
          id: "t1-q3",
          prompt: "Why use 'might' in feedback?",
          options: [
            "to sound less direct",
            "to talk about the past",
            "to sound more certain",
          ],
          correctIndex: 0,
          hint: "Kesinliği azaltır.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "Be honest, what do you think?",
          options: [
            "It's strong, though the ending is rushed.",
            "I honestly think on Mondays.",
            "Honesty is the best report.",
          ],
          correctIndex: 0,
          hint: "Dengeli bir geri bildirim ver.",
        },
        {
          id: "t2-q2",
          prompt: "Should I move it to the introduction?",
          options: [
            "I would, it deserves more attention.",
            "No, I moved house in June.",
            "Let me introduce you to it.",
          ],
          correctIndex: 0,
          hint: "Gerekçeli bir öneri yaz.",
        },
        {
          id: "t2-q3",
          prompt: "Is the background too long?",
          options: [
            "Perhaps you could trim it slightly.",
            "It's behind the building.",
            "Yes, I need a longer back.",
          ],
          correctIndex: 0,
          hint: "Yumuşak bir eleştiri seç.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["analysis", "The", "is", "thorough", "really"],
          answer: ["The", "analysis", "is", "really", "thorough"],
          hint: "Türkçesi: Analiz gerçekten kapsamlı.",
        },
        {
          id: "t3-q2",
          words: ["miss", "might", "the", "Readers", "main", "finding"],
          answer: ["Readers", "might", "miss", "the", "main", "finding"],
          hint: "Türkçesi: Okuyucular ana bulguyu kaçırabilir.",
        },
        {
          id: "t3-q3",
          words: ["shorten", "the", "introduction", "could", "you", "Perhaps"],
          answer: ["Perhaps", "you", "could", "shorten", "the", "introduction"],
          hint: "Türkçesi: Belki girişi kısaltabilirsin.",
        },
      ],
    },
  },
  {
    id: "b2-writing-reporting-survey-results",
    level: "B2",
    title: "Anket sonuçlarını yazmak",
    titleEn: "Reporting survey results",
    summary: "Learn how to report survey results clearly.",
    summaryTr: "Anket verilerini rapor diliyle özetlemeyi öğren.",
    glossary: {
      aim: "amaç",
      canteen: "kantin",
      desserts: "tatlı",
      examines: "incelemek",
      group: "gruplandırmak",
      majority: "çoğunluk",
      opinion: "görüş",
      recommendations: "öneri",
      results: "sonuç",
      survey: "anket",
      vast: "çok büyük",
      views: "görüş",
      while: "iken",
    },
    model: {
      contactName: "Student Council",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "18:45",
          text: "We have 200 survey answers about the canteen. How do we turn them into a report?",
          textTr:
            "Kantinle ilgili 200 anket cevabımız var. Bunları nasıl rapora dönüştürürüz?",
        },
        {
          id: "m2",
          sender: "me",
          time: "18:46",
          text: "Start with the aim: This report examines students' views on canteen food.",
          textTr:
            "Amaçla başla: Bu rapor, öğrencilerin kantin yemekleri hakkındaki görüşlerini inceler.",
        },
        {
          id: "m3",
          sender: "them",
          time: "18:48",
          text: "And the numbers? There are so many!",
          textTr: "Ya sayılar? Çok fazla var!",
        },
        {
          id: "m4",
          sender: "me",
          time: "18:49",
          text: "Group them. For example, the vast majority want cheaper meals, while only a few asked for more desserts.",
          textTr:
            "Gruplandır. Örneğin büyük çoğunluk daha ucuz yemek isterken yalnızca birkaç kişi daha fazla tatlı istedi.",
        },
        {
          id: "m5",
          sender: "them",
          time: "18:50",
          text: "Can I add my own opinion?",
          textTr: "Kendi görüşümü ekleyebilir miyim?",
        },
        {
          id: "m6",
          sender: "me",
          time: "18:51",
          text: "Not in the results. Save it for the recommendations at the end.",
          textTr: "Sonuçlar bölümünde değil. Onu sondaki önerilere sakla.",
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
            title: "Large amounts",
            titleTr: "Büyük miktarlar",
          },
          {
            id: "g2",
            title: "Small amounts",
            titleTr: "Küçük miktarlar",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "the vast majority",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "almost everyone",
            groupIndex: 0,
          },
          {
            id: "p3",
            text: "only a handful",
            groupIndex: 1,
          },
          {
            id: "p4",
            text: "hardly anyone",
            groupIndex: 1,
          },
          {
            id: "p5",
            text: "nine out of ten",
            groupIndex: 0,
          },
          {
            id: "p6",
            text: "a small minority",
            groupIndex: 1,
          },
        ],
        hint: "Hardly neredeyse hiç anlamı taşır.",
      },
      tips: [
        {
          en: "State the aim, the method and the results.",
          tr: "Amacı, yöntemi ve sonuçları belirt.",
        },
        {
          en: "Turn numbers into phrases like nine out of ten.",
          tr: "Sayıları nine out of ten gibi ifadelere dönüştür.",
        },
        {
          en: "Keep facts and recommendations separate.",
          tr: "Olgularla önerileri ayrı tut.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What does 'the vast majority' mean?",
          options: [
            "the oldest of them",
            "about half of them",
            "nearly all of them",
          ],
          correctIndex: 2,
          hint: "Çok büyük bir grubu anlatır.",
        },
        {
          id: "t1-q2",
          prompt: "Where should opinions go in a report?",
          options: ["in the recommendations", "in the title", "in the results"],
          correctIndex: 0,
          hint: "Mesajlaşmadaki son uyarıyı hatırla.",
        },
        {
          id: "t1-q3",
          prompt: "Which is written in report style?",
          options: [
            "I reckon it costs loads.",
            "OMG, the prices are crazy!",
            "The survey suggests that prices are too high.",
          ],
          correctIndex: 2,
          hint: "Nesnel bir dil ara.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "How should the report start?",
          options: [
            "At nine sharp.",
            "I started it by accident.",
            "With its aim.",
          ],
          correctIndex: 2,
          hint: "Raporun ilk bölümü soruluyor.",
        },
        {
          id: "t2-q2",
          prompt: "How many students want change?",
          options: [
            "The vast majority of them.",
            "Students are often late.",
            "They changed their minds.",
          ],
          correctIndex: 0,
          hint: "Miktar belirt.",
        },
        {
          id: "t2-q3",
          prompt: "Can I add my own opinion?",
          options: [
            "Yes, in the recommendations.",
            "No, opinions are cheap.",
            "Yes, add two and three.",
          ],
          correctIndex: 0,
          hint: "Uygun bölümü göster.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["meals", "majority", "cheaper", "want", "The", "vast"],
          answer: ["The", "vast", "majority", "want", "cheaper", "meals"],
          hint: "Türkçesi: Büyük çoğunluk daha ucuz yemek istiyor.",
        },
        {
          id: "t3-q2",
          words: ["students'", "report", "This", "the", "views", "examines"],
          answer: ["This", "report", "examines", "the", "students'", "views"],
          hint: "Türkçesi: Bu rapor öğrencilerin görüşlerini inceliyor.",
        },
        {
          id: "t3-q3",
          words: ["more", "Only", "a", "asked", "handful", "desserts", "for"],
          answer: ["Only", "a", "handful", "asked", "for", "more", "desserts"],
          hint: "Türkçesi: Yalnızca birkaç kişi daha fazla tatlı istedi.",
        },
      ],
    },
  },
  {
    id: "b2-writing-writing-a-petition",
    level: "B2",
    title: "Dilekçe yazmak",
    titleEn: "Writing a petition",
    summary: "Learn how to write a persuasive petition.",
    summaryTr: "Yerel bir konuda ikna edici dilekçe yazmayı öğren.",
    glossary: {
      act: "harekete geçmek",
      advance: "önceden",
      anger: "öfke",
      costs: "maliyeti olmak",
      council: "belediye meclisi",
      cover: "üstlenmek",
      demand: "talep",
      least: "en az",
      petition: "dilekçe",
      suffer: "zarar görmek",
      volunteers: "gönüllü",
    },
    model: {
      contactName: "Neighbourhood Forum",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "09:54",
          text: "The council wants to close our library. We must act fast!",
          textTr:
            "Belediye kütüphanemizi kapatmak istiyor. Hızlı hareket etmeliyiz!",
        },
        {
          id: "m2",
          sender: "me",
          time: "09:55",
          text: "Let's start a petition. We need a clear demand, not just anger.",
          textTr:
            "Bir dilekçe başlatalım. Yalnızca öfke değil, açık bir talep gerekiyor.",
        },
        {
          id: "m3",
          sender: "them",
          time: "09:56",
          text: "How about: Keep our library open at least four days a week?",
          textTr:
            "Şuna ne dersin: Kütüphanemiz haftada en az dört gün açık kalsın?",
        },
        {
          id: "m4",
          sender: "me",
          time: "09:58",
          text: "Excellent. Then we add who would suffer: 300 children who study there after school.",
          textTr:
            "Mükemmel. Sonra kimin zarar göreceğini ekleriz: Okuldan sonra orada çalışan 300 çocuk.",
        },
        {
          id: "m5",
          sender: "them",
          time: "09:59",
          text: "The council will say it costs too much.",
          textTr: "Belediye çok maliyetli olduğunu söyleyecek.",
        },
        {
          id: "m6",
          sender: "me",
          time: "10:00",
          text: "We should answer that in advance: volunteers have offered to cover two evenings.",
          textTr:
            "Buna önceden cevap vermeliyiz: Gönüllüler iki akşamı üstlenmeyi teklif etti.",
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
            title: "Clear demands",
            titleTr: "Açık talepler",
          },
          {
            id: "g2",
            title: "Supporting arguments",
            titleTr: "Destekleyici gerekçeler",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "Keep the library open.",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "Publish the full budget.",
            groupIndex: 0,
          },
          {
            id: "p3",
            text: "Hold a public meeting.",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "It is the only quiet place nearby.",
            groupIndex: 1,
          },
          {
            id: "p5",
            text: "300 children study there.",
            groupIndex: 1,
          },
          {
            id: "p6",
            text: "Volunteers can cover evenings.",
            groupIndex: 1,
          },
        ],
        hint: "Talepler emir kipinde, gerekçeler bilgi cümlesidir.",
      },
      tips: [
        {
          en: "Make one demand that is easy to understand.",
          tr: "Anlaşılması kolay tek bir talepte bulun.",
        },
        {
          en: "Show who is affected.",
          tr: "Kimlerin etkilendiğini göster.",
        },
        {
          en: "Answer the strongest objection before it is raised.",
          tr: "En güçlü itirazı dile getirilmeden cevapla.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What is a 'petition'?",
          options: [
            "a competition for writers",
            "a letter to a close friend",
            "a request signed by many people",
          ],
          correctIndex: 2,
          hint: "Çok sayıda imza toplanır.",
        },
        {
          id: "t1-q2",
          prompt: "What does 'in advance' mean?",
          options: ["before it happens", "at great speed", "for a high price"],
          correctIndex: 0,
          hint: "Zamanla ilgili bir kalıptır.",
        },
        {
          id: "t1-q3",
          prompt: "Which demand is the clearest?",
          options: [
            "Do something about culture.",
            "Keep the library open four days a week.",
            "Libraries are nice places.",
          ],
          correctIndex: 1,
          hint: "Ölçülebilir talebi seç.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "The council says it costs too much.",
          options: [
            "Volunteers have offered to help.",
            "The council is over there.",
            "Then buy two of them.",
          ],
          correctIndex: 0,
          hint: "İtiraza bilgiyle cevap ver.",
        },
        {
          id: "t2-q2",
          prompt: "Who would be affected?",
          options: [
            "The person who closed the door.",
            "It had a great effect.",
            "Children who study there after school.",
          ],
          correctIndex: 2,
          hint: "Etkilenen grubu belirt.",
        },
        {
          id: "t2-q3",
          prompt: "What exactly do we want?",
          options: [
            "We wanted it yesterday.",
            "Four opening days a week.",
            "Exactly, I agree with you.",
          ],
          correctIndex: 1,
          hint: "Talebi net söyle.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["a", "demand", "We", "need", "clear"],
          answer: ["We", "need", "a", "clear", "demand"],
          hint: "Türkçesi: Açık bir talebe ihtiyacımız var.",
        },
        {
          id: "t3-q2",
          words: [
            "Volunteers",
            "offered",
            "evenings",
            "two",
            "cover",
            "to",
            "have",
          ],
          answer: [
            "Volunteers",
            "have",
            "offered",
            "to",
            "cover",
            "two",
            "evenings",
          ],
          hint: "Türkçesi: Gönüllüler iki akşamı üstlenmeyi teklif etti.",
        },
        {
          id: "t3-q3",
          words: ["library", "to", "council", "close", "our", "The", "wants"],
          answer: ["The", "council", "wants", "to", "close", "our", "library"],
          hint: "Türkçesi: Belediye kütüphanemizi kapatmak istiyor.",
        },
      ],
    },
  },
  {
    id: "b2-writing-apologising-to-a-customer",
    level: "B2",
    title: "Müşteriye özür",
    titleEn: "Apologising to a customer",
    summary: "Learn how to write a sincere apology for a company.",
    summaryTr: "Şirket adına güven veren bir özür yazmayı öğren.",
    glossary: {
      accept: "kabul etmek",
      avoid: "kaçınmak",
      blame: "suç",
      mistake: "hata",
      order: "sipariş",
      prevent: "önlemek",
      received: "almak",
      refund: "iade",
      reply: "cevap vermek",
      responsibility: "sorumluluk",
      upset: "üzgün",
      wedding: "düğün",
      wrong: "yanlış",
    },
    model: {
      contactName: "Support Lead Mina",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "11:27",
          text: "A customer received the wrong cake for her wedding. How should we reply?",
          textTr:
            "Bir müşteriye düğünü için yanlış pasta gitmiş. Nasıl cevap verelim?",
        },
        {
          id: "m2",
          sender: "me",
          time: "11:29",
          text: "Avoid saying sorry if you were upset. It sounds as though we don't accept blame.",
          textTr:
            "Üzüldüyseniz özür dileriz demekten kaçın. Suçu kabul etmiyormuşuz gibi duruyor.",
        },
        {
          id: "m3",
          sender: "them",
          time: "11:30",
          text: "OK. What would you write instead?",
          textTr: "Tamam. Onun yerine ne yazardın?",
        },
        {
          id: "m4",
          sender: "me",
          time: "11:32",
          text: "We sent the wrong order, and we take full responsibility for this mistake.",
          textTr:
            "Yanlış siparişi gönderdik ve bu hatanın tüm sorumluluğunu üstleniyoruz.",
        },
        {
          id: "m5",
          sender: "them",
          time: "11:33",
          text: "Should we offer something?",
          textTr: "Bir şey teklif etmeli miyiz?",
        },
        {
          id: "m6",
          sender: "me",
          time: "11:34",
          text: "Yes, a full refund, and we should explain how we'll prevent it from happening again.",
          textTr:
            "Evet, tam iade; ayrıca tekrarlanmasını nasıl önleyeceğimizi açıklamalıyız.",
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
            title: "Taking responsibility",
            titleTr: "Sorumluluk alma",
          },
          {
            id: "g2",
            title: "Avoiding blame",
            titleTr: "Suçtan kaçınma",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "We sent the wrong order.",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "We're sorry if you were upset.",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "We should have checked it.",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "This was our mistake.",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "You didn't read the rules.",
            groupIndex: 1,
          },
          {
            id: "p6",
            text: "Mistakes were made.",
            groupIndex: 1,
          },
        ],
        hint: "If, edilgen yapı ve karşıyı suçlama sorumluluktan kaçar.",
      },
      tips: [
        {
          en: "Name the mistake openly.",
          tr: "Hatayı açıkça söyle.",
        },
        {
          en: "Never blame the customer.",
          tr: "Müşteriyi asla suçlama.",
        },
        {
          en: "Explain what will change.",
          tr: "Neyin değişeceğini açıkla.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "Why is 'Mistakes were made' weak?",
          options: [
            "It is grammatically wrong.",
            "It hides who was responsible.",
            "It is too friendly.",
          ],
          correctIndex: 1,
          hint: "Edilgen yapıda özne gizlidir.",
        },
        {
          id: "t1-q2",
          prompt: "Complete: We should ___ checked the order.",
          options: ["has", "had to", "have"],
          correctIndex: 2,
          hint: "Geçmişe dönük pişmanlık yapısı.",
        },
        {
          id: "t1-q3",
          prompt: "Which sentence is a real apology?",
          options: [
            "We're sorry that we sent the wrong cake.",
            "We're sorry that you feel that way.",
            "We're sorry, but these things happen.",
          ],
          correctIndex: 0,
          hint: "Kendi hatasını söyleyeni seç.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "How should we begin?",
          options: [
            "With a piece of cake.",
            "By admitting our mistake.",
            "We began on Tuesday.",
          ],
          correctIndex: 1,
          hint: "Özrün başlangıcını öner.",
        },
        {
          id: "t2-q2",
          prompt: "Should we offer anything?",
          options: [
            "Yes, a full refund.",
            "No, everything is free.",
            "Yes, she offered us tea.",
          ],
          correctIndex: 0,
          hint: "Telafi öner.",
        },
        {
          id: "t2-q3",
          prompt: "You've ruined my wedding!",
          options: [
            "Did you read the rules?",
            "We're deeply sorry. This was our fault.",
            "Weddings are always stressful.",
          ],
          correctIndex: 1,
          hint: "Sorumluluk alan cevabı seç.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: [
            "this",
            "full",
            "for",
            "We",
            "take",
            "responsibility",
            "mistake",
          ],
          answer: [
            "We",
            "take",
            "full",
            "responsibility",
            "for",
            "this",
            "mistake",
          ],
          hint: "Türkçesi: Bu hatanın tüm sorumluluğunu üstleniyoruz.",
        },
        {
          id: "t3-q2",
          words: ["We", "checked", "your", "should", "order", "have"],
          answer: ["We", "should", "have", "checked", "your", "order"],
          hint: "Türkçesi: Siparişinizi kontrol etmeliydik.",
        },
        {
          id: "t3-q3",
          words: ["from", "prevent", "again", "We", "will", "happening", "it"],
          answer: ["We", "will", "prevent", "it", "from", "happening", "again"],
          hint: "Türkçesi: Tekrar olmasını önleyeceğiz.",
        },
      ],
    },
  },
  {
    id: "b2-writing-summarising-an-article",
    level: "B2",
    title: "Makale özetlemek",
    titleEn: "Summarising an article",
    summary: "Learn how to summarise an article in your own words.",
    summaryTr: "Uzun bir metni kendi cümlelerinle özetlemeyi öğren.",
    glossary: {
      argues: "savunmak",
      argument: "sav",
      article: "makale",
      author: "yazar",
      creativity: "yaratıcılık",
      evidence: "kanıt",
      harms: "zarar vermek",
      lonely: "yalnız",
      memory: "hafıza",
      paraphrase: "başka sözlerle anlatmak",
      quotation: "alıntı",
      remote: "uzaktan",
      summarise: "özetlemek",
    },
    model: {
      contactName: "Classmate Theo",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "18:40",
          text: "I have to summarise a five-page article in a hundred words. Help!",
          textTr:
            "Beş sayfalık makaleyi yüz kelimede özetlemem gerekiyor. İmdat!",
        },
        {
          id: "m2",
          sender: "me",
          time: "18:42",
          text: "Read it once without taking notes, then write down the main argument from memory.",
          textTr: "Not almadan bir kez oku, sonra ana savı aklından yaz.",
        },
        {
          id: "m3",
          sender: "them",
          time: "18:44",
          text: "The author argues that remote work harms creativity.",
          textTr:
            "Yazar, uzaktan çalışmanın yaratıcılığa zarar verdiğini savunuyor.",
        },
        {
          id: "m4",
          sender: "me",
          time: "18:46",
          text: "Great, that's your first sentence. Now add the two strongest pieces of evidence.",
          textTr: "Harika, bu ilk cümlen. Şimdi en güçlü iki kanıtı ekle.",
        },
        {
          id: "m5",
          sender: "them",
          time: "18:47",
          text: "Can I copy his sentence about lonely offices?",
          textTr: "Yalnız ofislerle ilgili cümlesini kopyalayabilir miyim?",
        },
        {
          id: "m6",
          sender: "me",
          time: "18:48",
          text: "Better to paraphrase it. If you do copy it, use quotation marks.",
          textTr:
            "Kendi sözlerinle ifade etmen daha iyi. Kopyalarsan tırnak işareti kullan.",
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
            title: "Include",
            titleTr: "Dahil et",
          },
          {
            id: "g2",
            title: "Leave out",
            titleTr: "Dışarıda bırak",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "your own opinion",
            groupIndex: 1,
          },
          {
            id: "p2",
            text: "the author's conclusion",
            groupIndex: 0,
          },
          {
            id: "p3",
            text: "the strongest evidence",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "long quotations",
            groupIndex: 1,
          },
          {
            id: "p5",
            text: "minor examples",
            groupIndex: 1,
          },
          {
            id: "p6",
            text: "the main argument",
            groupIndex: 0,
          },
        ],
        hint: "Özet kısa olmalı ve yalnızca yazarın ana düşüncesini vermelidir.",
      },
      tips: [
        {
          en: "Use reporting verbs: argues, claims, suggests.",
          tr: "Aktarma fiilleri kullan: argues, claims, suggests.",
        },
        {
          en: "Paraphrase instead of copying.",
          tr: "Kopyalamak yerine kendi sözlerinle anlat.",
        },
        {
          en: "Do not add ideas that are not in the text.",
          tr: "Metinde olmayan fikirleri ekleme.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What does 'paraphrase' mean?",
          options: [
            "make it much longer",
            "read it aloud",
            "say it in different words",
          ],
          correctIndex: 2,
          hint: "Kopyalamanın alternatifi.",
        },
        {
          id: "t1-q2",
          prompt: "Which is a reporting verb?",
          options: ["contains", "runs", "argues"],
          correctIndex: 2,
          hint: "Yazarın görüşünü aktarmak için kullanılır.",
        },
        {
          id: "t1-q3",
          prompt: "What doesn't belong in a summary?",
          options: ["the conclusion", "the main idea", "your own opinion"],
          correctIndex: 2,
          hint: "Özet nesnel olmalıdır.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "What is the main argument?",
          options: [
            "We argued all morning.",
            "It's on the main road.",
            "That remote work harms creativity.",
          ],
          correctIndex: 2,
          hint: "Yazarın savını belirt.",
        },
        {
          id: "t2-q2",
          prompt: "Can I copy this sentence?",
          options: [
            "Yes, three copies, please.",
            "Only with quotation marks.",
            "The sentence was two years.",
          ],
          correctIndex: 1,
          hint: "Alıntı kuralını hatırlat.",
        },
        {
          id: "t2-q3",
          prompt: "My summary is too long.",
          options: [
            "Leave out the minor examples.",
            "Summer is even longer.",
            "Try adding three more pages.",
          ],
          correctIndex: 0,
          hint: "Kısaltma önerisi ver.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["memory", "argument", "Write", "from", "the", "main"],
          answer: ["Write", "the", "main", "argument", "from", "memory"],
          hint: "Türkçesi: Ana savı aklından yaz.",
        },
        {
          id: "t3-q2",
          words: ["all", "examples", "Leave", "the", "minor", "out"],
          answer: ["Leave", "out", "all", "the", "minor", "examples"],
          hint: "Türkçesi: Tüm küçük örnekleri dışarıda bırak.",
        },
        {
          id: "t3-q3",
          words: ["matter", "that", "offices", "argues", "author", "The"],
          answer: ["The", "author", "argues", "that", "offices", "matter"],
          hint: "Türkçesi: Yazar ofislerin önemli olduğunu savunuyor.",
        },
      ],
    },
  },
  {
    id: "b2-writing-describing-a-chart",
    level: "B2",
    title: "Grafik anlatmak",
    titleEn: "Describing a chart",
    summary: "Learn how to describe trends in a chart.",
    summaryTr: "Bir grafikteki değişimleri akıcı biçimde yazmayı öğren.",
    glossary: {
      chart: "grafik",
      decade: "on yıl",
      describe: "betimlemek",
      drop: "düşüş",
      gradually: "kademeli",
      hardly: "neredeyse hiç",
      levelling: "sabitlenmek",
      lowest: "düşük",
      precise: "kesin",
      rise: "yükselmek",
      sales: "satış",
      sharply: "keskin biçimde",
    },
    model: {
      contactName: "Study Partner Ines",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "11:04",
          text: "I have to describe this chart on bicycle sales, and all I can write is 'It went up'.",
          textTr:
            "Bisiklet satışları grafiğini anlatmam gerekiyor ve tek yazabildiğim 'It went up'.",
        },
        {
          id: "m2",
          sender: "me",
          time: "11:05",
          text: "Be more precise. Did it rise sharply or gradually?",
          textTr: "Daha kesin ol. Keskin mi yükseldi, kademeli mi?",
        },
        {
          id: "m3",
          sender: "them",
          time: "11:06",
          text: "Sharply at first, then it hardly changed for two years.",
          textTr: "Önce keskin, sonra iki yıl neredeyse hiç değişmedi.",
        },
        {
          id: "m4",
          sender: "me",
          time: "11:08",
          text: "So: Sales rose sharply until 2020 before levelling off.",
          textTr:
            "O zaman: Satışlar 2020'ye kadar keskin biçimde arttı, ardından sabitlendi.",
        },
        {
          id: "m5",
          sender: "them",
          time: "11:09",
          text: "Nice! And the drop at the end?",
          textTr: "Güzel! Ya sondaki düşüş?",
        },
        {
          id: "m6",
          sender: "me",
          time: "11:10",
          text: "They then fell by twelve per cent, which was the lowest point of the decade.",
          textTr:
            "Ardından yüzde on iki düştü, bu da on yılın en düşük noktasıydı.",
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
            title: "Going up",
            titleTr: "Yükseliş",
          },
          {
            id: "g2",
            title: "Going down",
            titleTr: "Düşüş",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "reached a peak",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "dropped suddenly",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "rose sharply",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "increased gradually",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "declined steadily",
            groupIndex: 1,
          },
          {
            id: "p6",
            text: "fell by twelve per cent",
            groupIndex: 1,
          },
        ],
        hint: "Decline ve drop azalma bildirir.",
      },
      tips: [
        {
          en: "Give an overview before the details.",
          tr: "Ayrıntılardan önce genel bir bakış sun.",
        },
        {
          en: "Combine a verb and an adverb: rose sharply.",
          tr: "Fiil ile zarfı birleştir: rose sharply.",
        },
        {
          en: "Select key points; don't list every number.",
          tr: "Önemli noktaları seç, her sayıyı sıralama.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What does 'level off' mean?",
          options: ["fall quickly", "go beyond the top", "stop changing"],
          correctIndex: 2,
          hint: "Çizgi düzleşir.",
        },
        {
          id: "t1-q2",
          prompt: "What is the opposite of 'sharply'?",
          options: ["suddenly", "strongly", "gradually"],
          correctIndex: 2,
          hint: "Yavaş yavaş anlamındaki sözcük.",
        },
        {
          id: "t1-q3",
          prompt: "Complete: Sales fell ___ twelve per cent.",
          options: ["by", "on", "at"],
          correctIndex: 0,
          hint: "Değişim miktarı bildiriliyor.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "Did sales rise slowly?",
          options: [
            "Yes, very suddenly.",
            "No, they rose sharply.",
            "No, the sale was slow.",
          ],
          correctIndex: 1,
          hint: "Değişim hızını düzelt.",
        },
        {
          id: "t2-q2",
          prompt: "What happened after 2020?",
          options: [
            "Everyone was at level two.",
            "The figures levelled off.",
            "It was after 2019.",
          ],
          correctIndex: 1,
          hint: "Eğilimi anlat.",
        },
        {
          id: "t2-q3",
          prompt: "Should I list every number?",
          options: [
            "Yes, call every number.",
            "No, list them all.",
            "No, just the key points.",
          ],
          correctIndex: 2,
          hint: "İpucu 3'ü hatırla.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["last", "sharply", "rose", "Sales", "until", "year"],
          answer: ["Sales", "rose", "sharply", "until", "last", "year"],
          hint: "Türkçesi: Satışlar geçen yıla kadar keskin biçimde arttı.",
        },
        {
          id: "t3-q2",
          words: ["fell", "by", "twelve", "The", "figures", "per", "cent"],
          answer: ["The", "figures", "fell", "by", "twelve", "per", "cent"],
          hint: "Türkçesi: Rakamlar yüzde on iki düştü.",
        },
        {
          id: "t3-q3",
          words: ["number", "changed", "hardly", "sales", "of", "The"],
          answer: ["The", "number", "of", "sales", "hardly", "changed"],
          hint: "Türkçesi: Satış sayısı neredeyse hiç değişmedi.",
        },
      ],
    },
  },
  {
    id: "b2-writing-a-dispute-over-a-deposit",
    level: "B2",
    title: "Depozito anlaşmazlığı",
    titleEn: "A dispute over a deposit",
    summary: "Learn how to defend your rights in writing.",
    summaryTr: "Hakkını belgelerle yazılı olarak savunmayı öğren.",
    glossary: {
      attached: "eklemek",
      carpet: "halı",
      consult: "danışmak",
      damage: "hasar",
      deducted: "kesmek",
      deposit: "depozito",
      dispute: "itiraz etmek",
      evidence: "kanıt",
      inventory: "envanter",
      landlord: "ev sahibi",
      scheme: "kurum, program",
      settled: "çözmek",
      stain: "leke",
    },
    model: {
      contactName: "Letting Agent",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "12:22",
          text: "We have deducted 200 pounds from your deposit for damage to the carpet.",
          textTr: "Halıdaki hasar için depozitonuzdan 200 pound kestik.",
        },
        {
          id: "m2",
          sender: "me",
          time: "12:24",
          text: "I'm afraid I have to dispute that. The stain was already there when I moved in.",
          textTr:
            "Maalesef buna itiraz etmek zorundayım. Leke ben taşındığımda zaten vardı.",
        },
        {
          id: "m3",
          sender: "them",
          time: "12:26",
          text: "Do you have any evidence of this?",
          textTr: "Buna dair bir kanıtınız var mı?",
        },
        {
          id: "m4",
          sender: "me",
          time: "12:27",
          text: "Yes, I've attached dated photographs, along with the inventory you signed.",
          textTr:
            "Evet, tarihli fotoğrafları ve imzaladığınız envanteri ekledim.",
        },
        {
          id: "m5",
          sender: "them",
          time: "12:28",
          text: "Thank you. I will need to consult the landlord.",
          textTr: "Teşekkürler. Ev sahibine danışmam gerekecek.",
        },
        {
          id: "m6",
          sender: "me",
          time: "12:30",
          text: "I understand. If this isn't settled by Friday, I'll contact the deposit scheme.",
          textTr:
            "Anlıyorum. Cumaya kadar çözülmezse depozito kurumuyla iletişime geçeceğim.",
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
            title: "Evidence",
            titleTr: "Kanıtlar",
          },
          {
            id: "g2",
            title: "Next steps",
            titleTr: "Sonraki adımlar",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "a signed inventory",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "copies of old emails",
            groupIndex: 0,
          },
          {
            id: "p3",
            text: "dated photographs",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "set a deadline",
            groupIndex: 1,
          },
          {
            id: "p5",
            text: "contact the deposit scheme",
            groupIndex: 1,
          },
          {
            id: "p6",
            text: "ask for a written reply",
            groupIndex: 1,
          },
        ],
        hint: "Sonraki adımlar fiille başlar.",
      },
      tips: [
        {
          en: "Refer to documents and dates.",
          tr: "Belgelere ve tarihlere atıfta bulun.",
        },
        {
          en: "State the next step without threatening.",
          tr: "Tehdit etmeden sonraki adımı belirt.",
        },
        {
          en: "Keep copies of everything you send.",
          tr: "Gönderdiğin her şeyin kopyasını sakla.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What does 'dispute' mean here?",
          options: [
            "pay it immediately",
            "forget about it",
            "say it isn't correct",
          ],
          correctIndex: 2,
          hint: "İtiraz etmekle ilgilidir.",
        },
        {
          id: "t1-q2",
          prompt: "Which evidence is the strongest?",
          options: [
            "my honest feelings",
            "dated photographs",
            "a story from a neighbour",
          ],
          correctIndex: 1,
          hint: "Doğrulanabilir belgeyi seç.",
        },
        {
          id: "t1-q3",
          prompt: "Complete: If this isn't settled, I ___ the scheme.",
          options: ["would contacted", "contacting", "will contact"],
          correctIndex: 2,
          hint: "Gerçek bir koşul cümlesi.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "Do you have any evidence?",
          options: [
            "Yes, I've attached dated photos.",
            "No, but here it is.",
            "Yes, it's quite evident.",
          ],
          correctIndex: 0,
          hint: "Kanıtını sun.",
        },
        {
          id: "t2-q2",
          prompt: "I need to consult the landlord.",
          options: [
            "The landlord insulted me.",
            "Fine, but please reply by Friday.",
            "I consulted him about cooking.",
          ],
          correctIndex: 1,
          hint: "Nazik ama kararlı ol.",
        },
        {
          id: "t2-q3",
          prompt: "The carpet was damaged.",
          options: [
            "I prefer wooden tables.",
            "It was already stained when I arrived.",
            "Then buy me a new one.",
          ],
          correctIndex: 1,
          hint: "Sorumluluğu gerekçeyle reddet.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["stain", "The", "already", "there", "was"],
          answer: ["The", "stain", "was", "already", "there"],
          hint: "Türkçesi: Leke zaten oradaydı.",
        },
        {
          id: "t3-q2",
          words: ["I've", "attached", "evidence", "as", "dated", "photographs"],
          answer: [
            "I've",
            "attached",
            "dated",
            "photographs",
            "as",
            "evidence",
          ],
          hint: "Türkçesi: Kanıt olarak tarihli fotoğraflar ekledim.",
        },
        {
          id: "t3-q3",
          words: ["that", "I", "to", "afraid", "have", "I'm", "dispute"],
          answer: ["I'm", "afraid", "I", "have", "to", "dispute", "that"],
          hint: "Türkçesi: Maalesef buna itiraz etmek zorundayım.",
        },
      ],
    },
  },
  {
    id: "b2-writing-writing-a-press-release",
    level: "B2",
    title: "Basın bülteni",
    titleEn: "Writing a press release",
    summary: "Learn how to write a press release for an event.",
    summaryTr: "Bir etkinliği gazeteciler için haberleştirmeyi öğren.",
    glossary: {
      entirely: "tamamen",
      headline: "manşet",
      host: "ev sahipliği yapmak",
      ignore: "görmezden gelmek",
      instance: "örnek",
      journalists: "gazeteci",
      lead: "başlamak, başa koymak",
      lively: "canlı",
      paragraph: "paragraf",
      press: "basın",
      quote: "alıntı",
      releases: "bülten",
      underneath: "altında",
    },
    model: {
      contactName: "Festival Director",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "09:25",
          text: "Journalists ignore our press releases. What are we doing wrong?",
          textTr:
            "Gazeteciler basın bültenlerimizi görmezden geliyor. Neyi yanlış yapıyoruz?",
        },
        {
          id: "m2",
          sender: "me",
          time: "09:27",
          text: "Your first paragraph talks about history. Lead with what is new.",
          textTr: "İlk paragrafınız tarihten söz ediyor. Yeni olanla başlayın.",
        },
        {
          id: "m3",
          sender: "them",
          time: "09:28",
          text: "For instance?",
          textTr: "Örneğin?",
        },
        {
          id: "m4",
          sender: "me",
          time: "09:30",
          text: "City to Host First Festival Run Entirely by Teenagers. That's a headline.",
          textTr:
            "Şehir, Tamamı Gençler Tarafından Yönetilen İlk Festivale Ev Sahipliği Yapacak. İşte bu bir manşet.",
        },
        {
          id: "m5",
          sender: "them",
          time: "09:31",
          text: "I love it. What goes underneath?",
          textTr: "Bayıldım. Altına ne gelecek?",
        },
        {
          id: "m6",
          sender: "me",
          time: "09:32",
          text: "Who, what, when, where and why in two sentences, followed by a lively quote.",
          textTr:
            "İki cümlede kim, ne, ne zaman, nerede ve neden; ardından canlı bir alıntı.",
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
            title: "At the top",
            titleTr: "En üstte",
          },
          {
            id: "g2",
            title: "Further down",
            titleTr: "Daha aşağıda",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "who, what, when and where",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "contact details",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "a list of sponsors",
            groupIndex: 1,
          },
          {
            id: "p4",
            text: "a short headline",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "the festival's history",
            groupIndex: 1,
          },
          {
            id: "p6",
            text: "the newest fact",
            groupIndex: 0,
          },
        ],
        hint: "En önemli ve yeni bilgi en üstte yer alır.",
      },
      tips: [
        {
          en: "Write the headline in the present tense or with to.",
          tr: "Manşeti geniş zamanla veya to ile yaz.",
        },
        {
          en: "Use a quote that sounds like a real person.",
          tr: "Gerçek bir insan gibi duran bir alıntı kullan.",
        },
        {
          en: "Add contact details at the end.",
          tr: "Sona iletişim bilgilerini ekle.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "'City to Host Festival' means the city...",
          options: ["will host it", "refused to host it", "hosted it"],
          correctIndex: 0,
          hint: "Manşetlerde to geleceği gösterir.",
        },
        {
          id: "t1-q2",
          prompt: "Which quote is the liveliest?",
          options: [
            "The event is an event for all.",
            "We argued, we cried, and we built this.",
            "We are pleased with the event.",
          ],
          correctIndex: 1,
          hint: "Gerçek bir insanın sesini ara.",
        },
        {
          id: "t1-q3",
          prompt: "What does 'lead with' mean here?",
          options: ["put first", "leave out", "follow slowly"],
          correctIndex: 0,
          hint: "Metnin başlangıcıyla ilgilidir.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "What should the headline say?",
          options: [
            "What is new about the festival.",
            "The headline was at noon.",
            "It has a headache.",
          ],
          correctIndex: 0,
          hint: "Haberin özünü belirt.",
        },
        {
          id: "t2-q2",
          prompt: "Where does the history go?",
          options: [
            "It goes back to school.",
            "Near the end.",
            "In the twelfth century.",
          ],
          correctIndex: 1,
          hint: "Yerleşim soruluyor.",
        },
        {
          id: "t2-q3",
          prompt: "Journalists ignore us.",
          options: [
            "Let's start with something new.",
            "Let's send fifty pages.",
            "I ignore them on holiday.",
          ],
          correctIndex: 0,
          hint: "Çözüm öner.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["Lead", "what", "really", "with", "new", "is"],
          answer: ["Lead", "with", "what", "is", "really", "new"],
          hint: "Türkçesi: Gerçekten yeni olanla başla.",
        },
        {
          id: "t3-q2",
          words: ["lively", "organiser", "an", "Add", "from", "a", "quote"],
          answer: ["Add", "a", "lively", "quote", "from", "an", "organiser"],
          hint: "Türkçesi: Bir organizatörden canlı bir alıntı ekle.",
        },
        {
          id: "t3-q3",
          words: ["festival", "The", "its", "will", "first", "city", "host"],
          answer: ["The", "city", "will", "host", "its", "first", "festival"],
          hint: "Türkçesi: Şehir ilk festivaline ev sahipliği yapacak.",
        },
      ],
    },
  },
  {
    id: "b2-writing-turning-someone-down-kindly",
    level: "B2",
    title: "Hassas bir ret",
    titleEn: "Turning someone down kindly",
    summary: "Learn how to reject an offer and keep a good relationship.",
    summaryTr: "Bir teklifi ilişkiyi koruyarak reddetmeyi öğren.",
    glossary: {
      absolutely: "kesinlikle",
      appreciate: "takdir etmek",
      chance: "fırsat",
      charities: "hayır kurumu",
      decision: "karar",
      designer: "tasarımcı",
      honesty: "dürüstlük",
      impressed: "etkilenmiş",
      poster: "afiş",
      proposal: "teklif",
      suit: "uymak",
      tough: "zor",
    },
    model: {
      contactName: "Freelancer Omar",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "11:32",
          text: "Hi! Did you have a chance to look at my proposal for the logo?",
          textTr: "Selam! Logo için teklifime bakma fırsatın oldu mu?",
        },
        {
          id: "m2",
          sender: "me",
          time: "11:34",
          text: "I did, and I was impressed by your use of colour. It was a tough decision.",
          textTr: "Baktım, renk kullanımından etkilendim. Zor bir karardı.",
        },
        {
          id: "m3",
          sender: "them",
          time: "11:36",
          text: "That sounds like a no.",
          textTr: "Bu hayır gibi duruyor.",
        },
        {
          id: "m4",
          sender: "me",
          time: "11:37",
          text: "I'm afraid so. We've chosen a designer who has worked with charities before.",
          textTr:
            "Ne yazık ki öyle. Daha önce hayır kurumlarıyla çalışmış bir tasarımcıyı seçtik.",
        },
        {
          id: "m5",
          sender: "them",
          time: "11:39",
          text: "I appreciate your honesty. Any chance of working together later?",
          textTr:
            "Dürüstlüğünü takdir ediyorum. İleride birlikte çalışma şansımız var mı?",
        },
        {
          id: "m6",
          sender: "me",
          time: "11:41",
          text: "Absolutely. We have a poster project in spring that would suit your style.",
          textTr: "Kesinlikle. Baharda tarzına uygun bir afiş projemiz var.",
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
            title: "Saying no clearly",
            titleTr: "Açıkça hayır deme",
          },
          {
            id: "g2",
            title: "Keeping the door open",
            titleTr: "Kapıyı açık bırakma",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "We won't be going ahead.",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "I'm afraid it's a no this time.",
            groupIndex: 0,
          },
          {
            id: "p3",
            text: "A spring project might suit you.",
            groupIndex: 1,
          },
          {
            id: "p4",
            text: "We've chosen another designer.",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "Please stay in touch.",
            groupIndex: 1,
          },
          {
            id: "p6",
            text: "We'd love to work with you later.",
            groupIndex: 1,
          },
        ],
        hint: "Kapıyı açık bırakanlar gelecekten söz eder.",
      },
      tips: [
        {
          en: "Don't hide the no in vague words.",
          tr: "Hayırı belirsiz sözlerin arkasına saklama.",
        },
        {
          en: "Give one honest reason.",
          tr: "Dürüst bir neden belirt.",
        },
        {
          en: "Only promise future work if you mean it.",
          tr: "Gelecek için ancak ciddiysen söz ver.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What is the danger of a vague answer?",
          options: [
            "The person may sleep.",
            "The person may keep waiting.",
            "The person may get paid.",
          ],
          correctIndex: 1,
          hint: "Belirsiz cevap umut verir.",
        },
        {
          id: "t1-q2",
          prompt: "What does 'it was a tough decision' suggest?",
          options: [
            "The choice was wrong.",
            "The choice wasn't easy.",
            "Nobody chose anything.",
          ],
          correctIndex: 1,
          hint: "Tough zor demektir.",
        },
        {
          id: "t1-q3",
          prompt: "Which reply is clear and kind?",
          options: [
            "We'll see, maybe, who knows.",
            "We loved it, but chose someone else.",
            "No. Your work is dull.",
          ],
          correctIndex: 1,
          hint: "Hem net hem saygılı olmalı.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "That sounds like a no.",
          options: [
            "I'm afraid it is, this time.",
            "No, it sounds like a yes and no.",
            "Sounds are important to me.",
          ],
          correctIndex: 0,
          hint: "Açık ve nazik ol.",
        },
        {
          id: "t2-q2",
          prompt: "Could you tell me why?",
          options: [
            "Because I'm telling you.",
            "Why is a short word.",
            "We needed experience with charities.",
          ],
          correctIndex: 2,
          hint: "Dürüst bir neden yaz.",
        },
        {
          id: "t2-q3",
          prompt: "Can we work together later?",
          options: [
            "Yes, we have a project in spring.",
            "We worked here earlier.",
            "Later than what?",
          ],
          correctIndex: 0,
          hint: "İleriye dönük fırsatı belirt.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["a", "was", "decision", "It", "tough", "very"],
          answer: ["It", "was", "a", "very", "tough", "decision"],
          hint: "Türkçesi: Çok zor bir karardı.",
        },
        {
          id: "t3-q2",
          words: ["have", "a", "different", "We", "designer", "chosen"],
          answer: ["We", "have", "chosen", "a", "different", "designer"],
          hint: "Türkçesi: Farklı bir tasarımcı seçtik.",
        },
        {
          id: "t3-q3",
          words: ["of", "by", "was", "impressed", "your", "colour", "use", "I"],
          answer: [
            "I",
            "was",
            "impressed",
            "by",
            "your",
            "use",
            "of",
            "colour",
          ],
          hint: "Türkçesi: Renk kullanımından etkilendim.",
        },
      ],
    },
  },
  {
    id: "b2-writing-chasing-a-late-payment",
    level: "B2",
    title: "Geciken ödeme",
    titleEn: "Chasing a late payment",
    summary: "Learn how to chase an unpaid invoice politely.",
    summaryTr: "Geciken bir ödemeyi kademeli tonla hatırlatmayı öğren.",
    glossary: {
      apologies: "özür",
      appreciate: "memnun olmak",
      arrange: "ayarlamak",
      attached: "eklemek",
      due: "vadesi gelen",
      following: "takip etmek",
      invoice: "fatura",
      overdue: "vadesi geçmiş",
      overlooked: "gözden kaçırmak",
      payment: "ödeme",
      reminder: "hatırlatma",
      transfer: "havale",
    },
    model: {
      contactName: "Accounts Department",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "me",
          time: "12:20",
          text: "I'm just following up on invoice 88, which was due on the 1st of March.",
          textTr:
            "1 Mart'ta vadesi dolan 88 numaralı fatura hakkında yazıyorum.",
        },
        {
          id: "m2",
          sender: "them",
          time: "12:21",
          text: "Apologies, it must have been overlooked. When was it sent?",
          textTr: "Özür dileriz, gözden kaçmış olmalı. Ne zaman gönderilmişti?",
        },
        {
          id: "m3",
          sender: "me",
          time: "12:23",
          text: "On the 1st of February, with a reminder two weeks ago. I've attached both.",
          textTr:
            "1 Şubat'ta, iki hafta önce de hatırlatma. İkisini de ekledim.",
        },
        {
          id: "m4",
          sender: "them",
          time: "12:24",
          text: "Thank you. We could pay it at the end of April.",
          textTr: "Teşekkürler. Nisan sonunda ödeyebiliriz.",
        },
        {
          id: "m5",
          sender: "me",
          time: "12:25",
          text: "As it is already overdue, I would appreciate payment by this Friday.",
          textTr: "Vadesi geçtiği için bu cumaya kadar ödenmesini rica ederim.",
        },
        {
          id: "m6",
          sender: "them",
          time: "12:26",
          text: "Understood. I'll arrange the transfer today.",
          textTr: "Anlaşıldı. Havaleyi bugün ayarlayacağım.",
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
            title: "First reminder",
            titleTr: "İlk hatırlatma",
          },
          {
            id: "g2",
            title: "Firmer reminder",
            titleTr: "Daha kararlı hatırlatma",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "The payment is now overdue.",
            groupIndex: 1,
          },
          {
            id: "p2",
            text: "Late fees will be added.",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "It may have been overlooked.",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "Could you check the invoice?",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "I must ask for payment by Friday.",
            groupIndex: 1,
          },
          {
            id: "p6",
            text: "I'm just following up.",
            groupIndex: 0,
          },
        ],
        hint: "Must, overdue ve fees daha kararlı bir ton taşır.",
      },
      tips: [
        {
          en: "Mention the invoice number and the due date.",
          tr: "Fatura numarasını ve vade tarihini belirt.",
        },
        {
          en: "Start softly and become firmer if needed.",
          tr: "Yumuşak başla, gerekirse kararlılaş.",
        },
        {
          en: "Give an exact new date.",
          tr: "Kesin bir yeni tarih ver.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What does 'overdue' mean?",
          options: [
            "cheaper than expected",
            "paid twice",
            "later than the agreed date",
          ],
          correctIndex: 2,
          hint: "Süresi geçmiş ödeme.",
        },
        {
          id: "t1-q2",
          prompt: "'It must have been overlooked' means...",
          options: [
            "probably nobody noticed it",
            "somebody had to read it",
            "it was looked at twice",
          ],
          correctIndex: 0,
          hint: "Geçmişe dair güçlü tahmin.",
        },
        {
          id: "t1-q3",
          prompt: "Which is the softest reminder?",
          options: [
            "Pay by noon or else.",
            "This is my final warning.",
            "I'm just following up on this.",
          ],
          correctIndex: 2,
          hint: "İlk mesaja uygun olanı seç.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "When was it sent?",
          options: [
            "On the 1st of February.",
            "By my accountant.",
            "To the wrong planet.",
          ],
          correctIndex: 0,
          hint: "Tarih soruluyor.",
        },
        {
          id: "t2-q2",
          prompt: "We could pay in April.",
          options: [
            "April is my favourite month.",
            "I'd appreciate payment by this Friday.",
            "You paid it last April.",
          ],
          correctIndex: 1,
          hint: "Kararlı bir yeni tarih ver.",
        },
        {
          id: "t2-q3",
          prompt: "I'll arrange the transfer today.",
          options: [
            "I arranged the flowers.",
            "Thank you for sorting this out.",
            "Please transfer to line two.",
          ],
          correctIndex: 1,
          hint: "Teşekkür ederek kapat.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["is", "weeks", "payment", "The", "overdue", "two", "now"],
          answer: ["The", "payment", "is", "now", "two", "weeks", "overdue"],
          hint: "Türkçesi: Ödemenin vadesi iki hafta geçti.",
        },
        {
          id: "t3-q2",
          words: ["the", "invoice", "on", "following", "I'm", "up", "just"],
          answer: ["I'm", "just", "following", "up", "on", "the", "invoice"],
          hint: "Türkçesi: Yalnızca faturayla ilgili bilgi almak istiyorum.",
        },
        {
          id: "t3-q3",
          words: ["by", "payment", "I", "appreciate", "Friday", "would"],
          answer: ["I", "would", "appreciate", "payment", "by", "Friday"],
          hint: "Türkçesi: Cumaya kadar ödeme yapmanızı rica ederim.",
        },
      ],
    },
  },
  {
    id: "b2-writing-writing-a-travel-blog",
    level: "B2",
    title: "Gezi yazısı",
    titleEn: "Writing a travel blog",
    summary: "Learn how to bring a travel text to life.",
    summaryTr:
      "Gezi yazısını duyulara seslenen ayrıntılarla canlandırmayı öğren.",
    glossary: {
      facts: "bilgi, olgu",
      instead: "yerine",
      market: "pazar",
      melon: "kavun",
      mint: "nane",
      moment: "an",
      paragraph: "paragraf",
      peaches: "şeftali",
      population: "nüfus",
      refused: "reddetmek",
      sellers: "satıcı",
      slice: "dilim",
      smelled: "kokmak",
    },
    model: {
      contactName: "Blog Editor Kim",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "14:56",
          text: "Your post says the market was beautiful and interesting. Can you show me instead?",
          textTr:
            "Yazında pazarın güzel ve ilginç olduğu geçiyor. Bunu bana gösterebilir misin?",
        },
        {
          id: "m2",
          sender: "me",
          time: "14:57",
          text: "Let me try: The air smelled of mint, and sellers sang the price of peaches.",
          textTr:
            "Deneyeyim: Hava nane kokuyordu ve satıcılar şeftali fiyatlarını şarkı gibi söylüyordu.",
        },
        {
          id: "m3",
          sender: "them",
          time: "14:58",
          text: "Now I'm there! What happened next?",
          textTr: "Şimdi oradayım! Sonra ne oldu?",
        },
        {
          id: "m4",
          sender: "me",
          time: "15:00",
          text: "An old man refused my money and cut me a slice of melon the size of a boat.",
          textTr:
            "Yaşlı bir adam paramı kabul etmedi ve bana kayık kadar bir kavun dilimi kesti.",
        },
        {
          id: "m5",
          sender: "them",
          time: "15:02",
          text: "Lovely. That one moment says more than ten facts.",
          textTr: "Çok hoş. O tek an, on bilgiden fazlasını söylüyor.",
        },
        {
          id: "m6",
          sender: "me",
          time: "15:03",
          text: "Then I'll cut the paragraph about the population.",
          textTr: "O zaman nüfusla ilgili paragrafı çıkarıyorum.",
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
            title: "Telling",
            titleTr: "Söyleyerek anlatma",
          },
          {
            id: "g2",
            title: "Showing",
            titleTr: "Göstererek anlatma",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "Sellers sang the prices.",
            groupIndex: 1,
          },
          {
            id: "p2",
            text: "The market was beautiful.",
            groupIndex: 0,
          },
          {
            id: "p3",
            text: "The air smelled of mint.",
            groupIndex: 1,
          },
          {
            id: "p4",
            text: "The food was nice.",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "It was an interesting day.",
            groupIndex: 0,
          },
          {
            id: "p6",
            text: "Melon juice ran down my arm.",
            groupIndex: 1,
          },
        ],
        hint: "Göstererek anlatan cümleler duyulara seslenir.",
      },
      tips: [
        {
          en: "Use smell, sound and touch, not just sight.",
          tr: "Yalnızca görmeyi değil, koku, ses ve dokunmayı kullan.",
        },
        {
          en: "Focus on one small moment.",
          tr: "Küçük bir ana odaklan.",
        },
        {
          en: "Cut facts readers can find anywhere.",
          tr: "Okurun her yerde bulabileceği bilgileri çıkar.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "Which sentence 'shows'?",
          options: [
            "It was a nice city.",
            "The weather was bad.",
            "Rain drummed on the metal roofs.",
          ],
          correctIndex: 2,
          hint: "Duyulara seslenen cümleyi seç.",
        },
        {
          id: "t1-q2",
          prompt: "'A slice the size of a boat' is...",
          options: [
            "a printing mistake",
            "an exaggeration for effect",
            "an exact measurement",
          ],
          correctIndex: 1,
          hint: "Abartılı bir benzetme.",
        },
        {
          id: "t1-q3",
          prompt: "Why cut the population?",
          options: [
            "Readers can find it anywhere.",
            "Numbers are always wrong.",
            "The number is a secret.",
          ],
          correctIndex: 0,
          hint: "İpucu 3'e bak.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "What did the market smell like?",
          options: [
            "Like, really big.",
            "Mint and warm bread.",
            "It smelled it first.",
          ],
          correctIndex: 1,
          hint: "Koku ayrıntısı ver.",
        },
        {
          id: "t2-q2",
          prompt: "What happened next?",
          options: [
            "The next one is mine.",
            "A stranger offered me melon.",
            "Next to the station.",
          ],
          correctIndex: 1,
          hint: "Hikâyeyi sürdür.",
        },
        {
          id: "t2-q3",
          prompt: "Can you show me instead of telling me?",
          options: [
            "It was very, very nice.",
            "I told you already.",
            "Sellers sang the price of peaches.",
          ],
          correctIndex: 2,
          hint: "Somut bir sahne seç.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["of", "The", "smelled", "mint", "air", "fresh"],
          answer: ["The", "air", "smelled", "of", "fresh", "mint"],
          hint: "Türkçesi: Hava taze nane kokuyordu.",
        },
        {
          id: "t3-q2",
          words: ["An", "my", "old", "man", "refused", "money"],
          answer: ["An", "old", "man", "refused", "my", "money"],
          hint: "Türkçesi: Yaşlı bir adam paramı kabul etmedi.",
        },
        {
          id: "t3-q3",
          words: ["small", "moment", "one", "Focus", "on"],
          answer: ["Focus", "on", "one", "small", "moment"],
          hint: "Türkçesi: Küçük bir ana odaklan.",
        },
      ],
    },
  },
  {
    id: "b2-writing-an-update-for-the-vet",
    level: "B2",
    title: "Rocky'nin tedavisi",
    titleEn: "An update for the vet",
    summary: "Learn how to write a clear health update.",
    summaryTr: "Bir sağlık durumunu düzenli ve kesin biçimde yazmayı öğren.",
    glossary: {
      appetite: "iştah",
      diary: "günlük",
      effects: "etki",
      extremely: "son derece",
      limps: "topallamak",
      mostly: "çoğunlukla",
      often: "sık",
      overall: "genel olarak",
      recovered: "toparlanmak",
      seems: "görünmek",
      side: "yan",
      tablets: "hap",
      usual: "her zamanki",
    },
    model: {
      contactName: "Dr Patel, Vet",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "18:56",
          text: "How has Rocky been since we changed his tablets?",
          textTr: "Haplarını değiştirdiğimizden beri Rocky nasıl?",
        },
        {
          id: "m2",
          sender: "me",
          time: "18:57",
          text: "Better overall. His appetite has returned, but he still limps after jumping.",
          textTr:
            "Genel olarak daha iyi. İştahı geri geldi ama zıpladıktan sonra hâlâ topallıyor.",
        },
        {
          id: "m3",
          sender: "them",
          time: "18:59",
          text: "How often does that happen?",
          textTr: "Bu ne sıklıkta oluyor?",
        },
        {
          id: "m4",
          sender: "me",
          time: "19:01",
          text: "Two or three times a day, mostly in the morning. I've been keeping a diary.",
          textTr:
            "Günde iki üç kez, çoğunlukla sabahları. Bir günlük tutuyorum.",
        },
        {
          id: "m5",
          sender: "them",
          time: "19:03",
          text: "That's extremely useful. Has he had any side effects?",
          textTr: "Bu son derece faydalı. Herhangi bir yan etki oldu mu?",
        },
        {
          id: "m6",
          sender: "me",
          time: "19:05",
          text: "He slept more than usual on Monday, but he seems to have recovered since then.",
          textTr:
            "Pazartesi her zamankinden fazla uyudu ama o zamandan beri toparlanmış görünüyor.",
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
            title: "Getting better",
            titleTr: "İyileşme",
          },
          {
            id: "g2",
            title: "Still worrying",
            titleTr: "Hâlâ endişe verici",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "He's sleeping more than usual.",
            groupIndex: 1,
          },
          {
            id: "p2",
            text: "He avoids the stairs.",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "He's playing again.",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "His appetite has returned.",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "He limps after jumping.",
            groupIndex: 1,
          },
          {
            id: "p6",
            text: "He seems to have recovered.",
            groupIndex: 0,
          },
        ],
        hint: "Endişe verenler normalden farklı davranışlardır.",
      },
      tips: [
        {
          en: "Describe what you see, not what you guess.",
          tr: "Tahminini değil, gördüğünü yaz.",
        },
        {
          en: "Include how often and when it happens.",
          tr: "Ne sıklıkta ve ne zaman olduğunu ekle.",
        },
        {
          en: "Keep the timeline clear with since and after.",
          tr: "Zaman sırasını since ve after ile netleştir.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "Which note helps the vet most?",
          options: [
            "Something may be wrong.",
            "He looks kind of sad to me.",
            "He limped three times on Tuesday.",
          ],
          correctIndex: 2,
          hint: "Ölçülebilir gözlemi seç.",
        },
        {
          id: "t1-q2",
          prompt: "What does 'appetite' mean?",
          options: ["ability to jump", "wish to eat", "need to sleep"],
          correctIndex: 1,
          hint: "Yemekle ilgili bir istektir.",
        },
        {
          id: "t1-q3",
          prompt: "Complete: He seems to ___ recovered.",
          options: ["having", "have", "has"],
          correctIndex: 1,
          hint: "Seem to'dan sonra yalın biçim gelir.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "How often does he limp?",
          options: [
            "For about two metres.",
            "Since he was a cat.",
            "About twice a day.",
          ],
          correctIndex: 2,
          hint: "Sıklık soruluyor.",
        },
        {
          id: "t2-q2",
          prompt: "Any side effects?",
          options: [
            "On his left side.",
            "It affected the weather.",
            "He was sleepier on Monday.",
          ],
          correctIndex: 2,
          hint: "Yan etkiyi belirt.",
        },
        {
          id: "t2-q3",
          prompt: "How has he been?",
          options: [
            "He's a very old been.",
            "Better, though he still limps.",
            "He has been to Paris.",
          ],
          correctIndex: 1,
          hint: "Genel durumu yaz.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["returned", "to", "His", "normal", "appetite", "has"],
          answer: ["His", "appetite", "has", "returned", "to", "normal"],
          hint: "Türkçesi: İştahı normale döndü.",
        },
        {
          id: "t3-q2",
          words: ["recovered", "seems", "He", "well", "to", "have"],
          answer: ["He", "seems", "to", "have", "recovered", "well"],
          hint: "Türkçesi: İyi toparlanmış görünüyor.",
        },
        {
          id: "t3-q3",
          words: ["I've", "a", "diary", "daily", "been", "keeping"],
          answer: ["I've", "been", "keeping", "a", "daily", "diary"],
          hint: "Türkçesi: Günlük notlar tutuyorum.",
        },
      ],
    },
  },
  {
    id: "b2-writing-writing-a-personal-statement",
    level: "B2",
    title: "Kişisel beyan",
    titleEn: "Writing a personal statement",
    summary: "Learn how to write a personal statement for university.",
    summaryTr: "Üniversite başvurusu için kendini anlatmayı öğren.",
    glossary: {
      applicants: "aday",
      biology: "biyoloji",
      connect: "bağlamak",
      curious: "meraklı",
      jar: "kavanoz",
      line: "çizgi",
      local: "yerel",
      measure: "ölçmek",
      patience: "sabır",
      quality: "kalite",
      scientist: "bilim insanı",
      statement: "beyan",
      tadpoles: "iribaş",
    },
    model: {
      contactName: "Admissions Mentor",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "me",
          time: "18:04",
          text: "My statement starts with: I have loved biology since I was a child.",
          textTr:
            "Beyanım şöyle başlıyor: Çocukluğumdan beri biyolojiyi seviyorum.",
        },
        {
          id: "m2",
          sender: "them",
          time: "18:05",
          text: "Many applicants say that. What first made you curious?",
          textTr: "Birçok aday bunu söyler. Seni ilk meraklandıran neydi?",
        },
        {
          id: "m3",
          sender: "me",
          time: "18:07",
          text: "When I was nine, I kept a jar of tadpoles and drew them every day.",
          textTr:
            "Dokuz yaşımdayken bir kavanozda iribaş besler, onları her gün çizerdim.",
        },
        {
          id: "m4",
          sender: "them",
          time: "18:08",
          text: "Wonderful! Start with the jar. Then connect it to what you do now.",
          textTr:
            "Harika! Kavanozla başla. Sonra bunu bugün yaptıklarına bağla.",
        },
        {
          id: "m5",
          sender: "me",
          time: "18:09",
          text: "I now measure water quality with a local group, which taught me patience.",
          textTr:
            "Şimdi yerel bir grupla su kalitesini ölçüyorum; bu bana sabrı öğretti.",
        },
        {
          id: "m6",
          sender: "them",
          time: "18:10",
          text: "Perfect. The reader can see a line from the child to the scientist.",
          textTr:
            "Mükemmel. Okuyucu çocuktan bilim insanına uzanan çizgiyi görebiliyor.",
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
            title: "Strong opening",
            titleTr: "Güçlü giriş",
          },
          {
            id: "g2",
            title: "Weak opening",
            titleTr: "Zayıf giriş",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "I am a passionate person.",
            groupIndex: 1,
          },
          {
            id: "p2",
            text: "At nine, I kept a jar of tadpoles.",
            groupIndex: 0,
          },
          {
            id: "p3",
            text: "I have always loved science.",
            groupIndex: 1,
          },
          {
            id: "p4",
            text: "I once followed a snail for an hour.",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "Science is very important.",
            groupIndex: 1,
          },
          {
            id: "p6",
            text: "The microscope was older than me.",
            groupIndex: 0,
          },
        ],
        hint: "Güçlü girişler yaşanmış bir sahneyle başlar.",
      },
      tips: [
        {
          en: "Open with a scene only you could write.",
          tr: "Yalnızca senin yazabileceğin bir sahneyle başla.",
        },
        {
          en: "Connect the past, the present and your goals.",
          tr: "Geçmişi, bugünü ve hedeflerini bağla.",
        },
        {
          en: "Reflect on what each experience taught you.",
          tr: "Her deneyimin sana ne öğrettiğini düşün.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "Why is 'I have always loved science' weak?",
          options: [
            "It has a grammar mistake.",
            "It is too personal.",
            "Anyone could write it.",
          ],
          correctIndex: 2,
          hint: "Özgün olmaması sorun.",
        },
        {
          id: "t1-q2",
          prompt: "What does 'reflect on' mean?",
          options: ["think carefully about", "copy from", "shine a light on"],
          correctIndex: 0,
          hint: "Deneyimden ders çıkarmakla ilgilidir.",
        },
        {
          id: "t1-q3",
          prompt: "Complete: I measure water, ___ taught me patience.",
          options: ["that it", "which", "what"],
          correctIndex: 1,
          hint: "Önceki cümlenin tamamına gönderme yapar.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "What first made you curious?",
          options: [
            "It was made in China.",
            "I was second, not first.",
            "A jar of tadpoles on my desk.",
          ],
          correctIndex: 2,
          hint: "Somut bir anı ver.",
        },
        {
          id: "t2-q2",
          prompt: "What did that teach you?",
          options: [
            "It taught me to be patient.",
            "My teacher taught me too.",
            "It was on Tuesdays.",
          ],
          correctIndex: 0,
          hint: "Kazanımı belirt.",
        },
        {
          id: "t2-q3",
          prompt: "Many applicants say that.",
          options: [
            "Many people live in cities.",
            "I'll say it louder.",
            "Then I'll start with my own story.",
          ],
          correctIndex: 2,
          hint: "Metni özgünleştir.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["jar", "I", "of", "a", "kept", "tadpoles"],
          answer: ["I", "kept", "a", "jar", "of", "tadpoles"],
          hint: "Türkçesi: Bir kavanozda iribaş besledim.",
        },
        {
          id: "t3-q2",
          words: ["experience", "The", "patient", "taught", "me", "be", "to"],
          answer: ["The", "experience", "taught", "me", "to", "be", "patient"],
          hint: "Türkçesi: Bu deneyim bana sabırlı olmayı öğretti.",
        },
        {
          id: "t3-q3",
          words: ["personal", "own", "story", "Start", "your", "with"],
          answer: ["Start", "with", "your", "own", "personal", "story"],
          hint: "Türkçesi: Kendi kişisel hikâyenle başla.",
        },
      ],
    },
  },
  {
    id: "b2-writing-communicating-in-a-crisis",
    level: "B2",
    title: "Kriz mesajı",
    titleEn: "Communicating in a crisis",
    summary: "Learn how to write clear updates during a crisis.",
    summaryTr: "Bir aksaklıkta kısa ve güven veren duyuru yazmayı öğren.",
    glossary: {
      aware: "farkında",
      cause: "neden",
      customers: "müşteri",
      data: "veri",
      details: "ayrıntı",
      fixed: "düzeltmek",
      furious: "öfkeli",
      promise: "söz vermek",
      safe: "güvende",
      update: "bilgilendirmek",
      whether: "olsun olmasın",
      wise: "akıllıca",
    },
    model: {
      contactName: "Operations Chief",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "08:54",
          text: "Our website has been down for an hour, and customers are furious.",
          textTr: "Sitemiz bir saattir çalışmıyor ve müşteriler öfkeli.",
        },
        {
          id: "m2",
          sender: "me",
          time: "08:55",
          text: "We should post now, even though we don't know the cause yet.",
          textTr: "Nedenini henüz bilmesek de şimdi paylaşım yapmalıyız.",
        },
        {
          id: "m3",
          sender: "them",
          time: "08:57",
          text: "What can we say without details?",
          textTr: "Ayrıntı olmadan ne söyleyebiliriz?",
        },
        {
          id: "m4",
          sender: "me",
          time: "08:58",
          text: "We are aware of the problem, your data is safe, and we'll update you at noon.",
          textTr:
            "Sorunun farkındayız, verileriniz güvende ve öğlen sizi bilgilendireceğiz.",
        },
        {
          id: "m5",
          sender: "them",
          time: "09:00",
          text: "Is it wise to promise a time?",
          textTr: "Saat sözü vermek akıllıca mı?",
        },
        {
          id: "m6",
          sender: "me",
          time: "09:01",
          text: "Yes, as long as we post at noon, whether or not it's fixed.",
          textTr:
            "Evet, sorun çözülsün ya da çözülmesin öğlen paylaşım yaptığımız sürece.",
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
            title: "Reassuring",
            titleTr: "Güven veren",
          },
          {
            id: "g2",
            title: "Making it worse",
            titleTr: "Durumu kötüleştiren",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "Your data is safe.",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "It's not our fault.",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "We have no idea.",
            groupIndex: 1,
          },
          {
            id: "p4",
            text: "We'll update you at noon.",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "Our team is working on it.",
            groupIndex: 0,
          },
          {
            id: "p6",
            text: "Please stop writing to us.",
            groupIndex: 1,
          },
        ],
        hint: "Suçtan kaçan ve müşteriyi iten sözler durumu kötüleştirir.",
      },
      tips: [
        {
          en: "Say what you know and what you don't.",
          tr: "Bildiğini ve bilmediğini söyle.",
        },
        {
          en: "Give the time of the next update.",
          tr: "Sonraki bilgilendirmenin saatini ver.",
        },
        {
          en: "Use short sentences; people are stressed.",
          tr: "Kısa cümleler kullan, insanlar gergin.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "'The site is down' means...",
          options: [
            "it is cheaper",
            "it is on a lower floor",
            "it isn't working",
          ],
          correctIndex: 2,
          hint: "Sistemlerin çalışmamasıyla ilgilidir.",
        },
        {
          id: "t1-q2",
          prompt: "What do customers need first?",
          options: [
            "a history of the company",
            "a long technical report",
            "to know that you're aware",
          ],
          correctIndex: 2,
          hint: "İlk duyurunun amacını düşün.",
        },
        {
          id: "t1-q3",
          prompt: "What does 'whether or not it's fixed' mean?",
          options: ["after it works", "in both cases", "only if it works"],
          correctIndex: 1,
          hint: "Sonuç ne olursa olsun.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "What caused the problem?",
          options: [
            "Because it's a cause.",
            "The problem caused it.",
            "We're still investigating.",
          ],
          correctIndex: 2,
          hint: "Bilmediğini dürüstçe belirt.",
        },
        {
          id: "t2-q2",
          prompt: "Is my data safe?",
          options: [
            "Yes, it hasn't been affected.",
            "Your date is on Friday.",
            "Safe is over there.",
          ],
          correctIndex: 0,
          hint: "Güven ver.",
        },
        {
          id: "t2-q3",
          prompt: "When will we hear more?",
          options: [
            "More than an hour long.",
            "I can hear you now.",
            "We'll post again at noon.",
          ],
          correctIndex: 2,
          hint: "Bir sonraki bilgilendirmeyi bildir.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["problem", "of", "We", "are", "the", "aware"],
          answer: ["We", "are", "aware", "of", "the", "problem"],
          hint: "Türkçesi: Sorunun farkındayız.",
        },
        {
          id: "t3-q2",
          words: ["Our", "working", "on", "team", "now", "it", "is"],
          answer: ["Our", "team", "is", "working", "on", "it", "now"],
          hint: "Türkçesi: Ekibimiz şu anda üzerinde çalışıyor.",
        },
        {
          id: "t3-q3",
          words: ["update", "We", "at", "you", "noon", "will"],
          answer: ["We", "will", "update", "you", "at", "noon"],
          hint: "Türkçesi: Öğlen sizi bilgilendireceğiz.",
        },
      ],
    },
  },
  {
    id: "b2-writing-writing-instructions",
    level: "B2",
    title: "Kullanım kılavuzu",
    titleEn: "Writing instructions",
    summary: "Learn how to write instructions nobody can misread.",
    summaryTr: "Yanlış anlaşılmayacak talimatlar yazmayı öğren.",
    glossary: {
      action: "eylem",
      broke: "bozmak",
      cool: "soğumak, soğuk",
      cooled: "soğumak, soğuk",
      exactly: "aynen",
      fault: "hata",
      filter: "filtre",
      guide: "kılavuz",
      machine: "makine",
      per: "başına",
      remove: "çıkarmak",
      step: "adım",
      until: "-e kadar",
      warning: "uyarı",
    },
    model: {
      contactName: "Product Tester",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "18:45",
          text: "I followed your guide and broke the coffee machine.",
          textTr: "Kılavuzunu izledim ve kahve makinesini bozdum.",
        },
        {
          id: "m2",
          sender: "me",
          time: "18:47",
          text: "Oh dear! Which step went wrong?",
          textTr: "Eyvah! Hangi adım ters gitti?",
        },
        {
          id: "m3",
          sender: "them",
          time: "18:48",
          text: "Step four: Remove the filter after the machine has cooled down. I read that too late.",
          textTr:
            "Dördüncü adım: Makine soğuduktan sonra filtreyi çıkarın. Onu çok geç okudum.",
        },
        {
          id: "m4",
          sender: "me",
          time: "18:50",
          text: "My fault. The warning should come before the action, not after it.",
          textTr: "Benim hatam. Uyarı eylemden sonra değil, önce gelmeli.",
        },
        {
          id: "m5",
          sender: "them",
          time: "18:51",
          text: "So: Wait until the machine is cool. Then remove the filter.",
          textTr:
            "Yani: Makine soğuyana kadar bekleyin. Sonra filtreyi çıkarın.",
        },
        {
          id: "m6",
          sender: "me",
          time: "18:53",
          text: "Exactly. One action per step, in the order people do them.",
          textTr: "Aynen. Her adımda tek eylem, yapıldıkları sırayla.",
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
            title: "Clear instructions",
            titleTr: "Açık talimatlar",
          },
          {
            id: "g2",
            title: "Unclear instructions",
            titleTr: "Belirsiz talimatlar",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "Do the usual thing.",
            groupIndex: 1,
          },
          {
            id: "p2",
            text: "Add some water or so.",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "Wait until it is cool.",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "Press the red button once.",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "Press it for a while.",
            groupIndex: 1,
          },
          {
            id: "p6",
            text: "Fill the tank to the line.",
            groupIndex: 0,
          },
        ],
        hint: "A while, or so ve usual belirsizdir.",
      },
      tips: [
        {
          en: "Put warnings before the action.",
          tr: "Uyarıları eylemden önce koy.",
        },
        {
          en: "Use one verb for each step.",
          tr: "Her adım için tek fiil kullan.",
        },
        {
          en: "Test your text on someone new.",
          tr: "Metnini konuyu bilmeyen birinde dene.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "Which step is the clearest?",
          options: [
            "Press the red button once.",
            "Deal with the button.",
            "The button should be sort of pressed.",
          ],
          correctIndex: 0,
          hint: "Kesin ve tek eylemli adımı seç.",
        },
        {
          id: "t1-q2",
          prompt: "Where should a warning go?",
          options: ["before the action", "on the last page", "in small print"],
          correctIndex: 0,
          hint: "Kahve makinesi neden bozulmuştu?",
        },
        {
          id: "t1-q3",
          prompt: "Complete: Wait ___ the machine is cool.",
          options: ["during", "by", "until"],
          correctIndex: 2,
          hint: "Bir ana kadar beklemek.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "Which step went wrong?",
          options: [
            "Step four, I think.",
            "It was wrong of you.",
            "I stepped on it.",
          ],
          correctIndex: 0,
          hint: "Adımı belirt.",
        },
        {
          id: "t2-q2",
          prompt: "How long should I press it?",
          options: [
            "With your thumb.",
            "It's three metres long.",
            "For three seconds.",
          ],
          correctIndex: 2,
          hint: "Süre soruluyor.",
        },
        {
          id: "t2-q3",
          prompt: "How can I improve my guide?",
          options: [
            "Ask a beginner to test it.",
            "Hide the difficult steps.",
            "The guide was very tall.",
          ],
          correctIndex: 0,
          hint: "İşe yarar bir öneri ver.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["machine", "until", "is", "the", "cool", "Wait"],
          answer: ["Wait", "until", "the", "machine", "is", "cool"],
          hint: "Türkçesi: Makine soğuyana kadar bekleyin.",
        },
        {
          id: "t3-q2",
          words: ["red", "only", "Press", "the", "once", "button"],
          answer: ["Press", "the", "red", "button", "only", "once"],
          hint: "Türkçesi: Kırmızı düğmeye yalnızca bir kez basın.",
        },
        {
          id: "t3-q3",
          words: [
            "the",
            "warning",
            "come",
            "The",
            "action",
            "should",
            "before",
          ],
          answer: [
            "The",
            "warning",
            "should",
            "come",
            "before",
            "the",
            "action",
          ],
          hint: "Türkçesi: Uyarı eylemden önce gelmeli.",
        },
      ],
    },
  },
  {
    id: "b2-writing-writing-a-balanced-argument",
    level: "B2",
    title: "Tartışmada denge",
    titleEn: "Writing a balanced argument",
    summary: "Learn how to write a balanced essay argument.",
    summaryTr: "Bir konuda iki tarafı da yazıp sonuca varmayı öğren.",
    glossary: {
      against: "karşı",
      arguments: "gerekçe",
      banned: "yasaklamak",
      conclude: "sonuca varmak",
      designed: "tasarlamak",
      essay: "deneme",
      independence: "bağımsızlık",
      inequality: "eşitsizlik",
      rant: "öfkeli yakınma",
      supporter: "destekçi",
      suppose: "sanmak",
      widens: "genişletmek",
    },
    model: {
      contactName: "Debate Partner",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "18:55",
          text: "Our essay title is: Should homework be banned? I only have arguments against it.",
          textTr:
            "Denememizin başlığı: Ödev yasaklanmalı mı? Bende yalnızca ödeve karşı gerekçeler var.",
        },
        {
          id: "m2",
          sender: "me",
          time: "18:57",
          text: "Then it'll read like a rant. What would a supporter of homework say?",
          textTr:
            "O zaman öfkeli bir yakınma gibi durur. Ödevi savunan biri ne derdi?",
        },
        {
          id: "m3",
          sender: "them",
          time: "18:58",
          text: "That it builds independence, I suppose.",
          textTr: "Sanırım bağımsızlık kazandırdığını.",
        },
        {
          id: "m4",
          sender: "me",
          time: "19:00",
          text: "Good. On the one hand, homework builds independence; on the other hand, it widens inequality.",
          textTr:
            "İyi. Bir yandan ödev bağımsızlık kazandırır, öte yandan eşitsizliği artırır.",
        },
        {
          id: "m5",
          sender: "them",
          time: "19:01",
          text: "Why inequality?",
          textTr: "Neden eşitsizlik?",
        },
        {
          id: "m6",
          sender: "me",
          time: "19:03",
          text: "Because not every child has a quiet room. Now you can conclude: less homework, better designed.",
          textTr:
            "Çünkü her çocuğun sessiz bir odası yok. Artık şu sonuca varabilirsin: daha az ama daha iyi tasarlanmış ödev.",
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
            title: "For homework",
            titleTr: "Ödevi destekleyen",
          },
          {
            id: "g2",
            title: "Against homework",
            titleTr: "Ödeve karşı",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "Tired children learn less.",
            groupIndex: 1,
          },
          {
            id: "p2",
            text: "It widens inequality.",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "Parents can follow progress.",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "It reduces family time.",
            groupIndex: 1,
          },
          {
            id: "p5",
            text: "It builds independence.",
            groupIndex: 0,
          },
          {
            id: "p6",
            text: "It gives extra practice.",
            groupIndex: 0,
          },
        ],
        hint: "Karşı gerekçeler ödevin zararlarını anlatır.",
      },
      tips: [
        {
          en: "Give the other side a fair hearing.",
          tr: "Karşı tarafa adil biçimde yer ver.",
        },
        {
          en: "Support each point with a reason.",
          tr: "Her noktayı bir nedenle destekle.",
        },
        {
          en: "Reach a conclusion, not a list.",
          tr: "Liste değil, bir sonuç sun.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What is a 'rant'?",
          options: ["a short poem", "a long angry speech", "a balanced report"],
          correctIndex: 1,
          hint: "Tek taraflı ve öfkelidir.",
        },
        {
          id: "t1-q2",
          prompt: "Complete: On the one hand..., on the ___ hand...",
          options: ["other", "second", "next"],
          correctIndex: 0,
          hint: "Karşıtlık bildiren kalıp.",
        },
        {
          id: "t1-q3",
          prompt: "Which conclusion is balanced?",
          options: [
            "Some say yes, some say no.",
            "Homework should be shorter, not banned.",
            "Homework is evil and stupid.",
          ],
          correctIndex: 1,
          hint: "Görüş bildiren ama ölçülü olanı seç.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "What would a supporter say?",
          options: [
            "They support a football team.",
            "I'd say hello first.",
            "That it builds independence.",
          ],
          correctIndex: 2,
          hint: "Karşı görüşü düşün.",
        },
        {
          id: "t2-q2",
          prompt: "Why does it increase inequality?",
          options: [
            "Not every child has a quiet room.",
            "Because it's homework time.",
            "It equals four.",
          ],
          correctIndex: 0,
          hint: "Neden belirt.",
        },
        {
          id: "t2-q3",
          prompt: "What's our conclusion?",
          options: [
            "Less homework, but better designed.",
            "It's in the introduction.",
            "We concluded at five o'clock.",
          ],
          correctIndex: 0,
          hint: "Sonuç cümlesi ver.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["independence", "Homework", "can", "build", "real"],
          answer: ["Homework", "can", "build", "real", "independence"],
          hint: "Türkçesi: Ödev gerçek bir bağımsızlık kazandırabilir.",
        },
        {
          id: "t3-q2",
          words: ["child", "every", "room", "quiet", "has", "a", "Not"],
          answer: ["Not", "every", "child", "has", "a", "quiet", "room"],
          hint: "Türkçesi: Her çocuğun sessiz bir odası yok.",
        },
        {
          id: "t3-q3",
          words: ["hearing", "other", "the", "side", "Give", "a", "fair"],
          answer: ["Give", "the", "other", "side", "a", "fair", "hearing"],
          hint: "Türkçesi: Karşı tarafa adil biçimde kulak ver.",
        },
      ],
    },
  },
  {
    id: "b2-writing-calming-an-angry-group-chat",
    level: "B2",
    title: "Çatışmayı yatıştırmak",
    titleEn: "Calming an angry group chat",
    summary: "Learn how to calm a tense group chat.",
    summaryTr: "Gergin bir grup sohbetini yazıyla sakinleştirmeyi öğren.",
    glossary: {
      annoyed: "sinirlenmiş",
      dinner: "akşam yemeği",
      fridge: "buzdolabı",
      label: "etiketlemek",
      mixed: "karıştırmak",
      perhaps: "belki",
      possible: "mümkün",
      shelf: "raf",
      suppose: "sanmak",
      thief: "hırsız",
      whoever: "her kim",
    },
    model: {
      contactName: "Flatshare Group",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "12:38",
          text: "Whoever keeps eating my food is a thief!",
          textTr: "Yiyeceklerimi yiyip duran her kimse hırsızdır!",
        },
        {
          id: "m2",
          sender: "me",
          time: "12:39",
          text: "I get why you're annoyed. I would be too. Can we work out what happened?",
          textTr:
            "Neden sinirlendiğini anlıyorum. Ben de sinirlenirdim. Ne olduğunu çözebilir miyiz?",
        },
        {
          id: "m3",
          sender: "them",
          time: "12:40",
          text: "It was my dinner, with my name on it.",
          textTr: "Benim akşam yemeğimdi, üstünde adım yazıyordu.",
        },
        {
          id: "m4",
          sender: "me",
          time: "12:42",
          text: "That's not on. Perhaps someone mixed up the shelves after we cleaned the fridge.",
          textTr:
            "Bu kabul edilemez. Belki dolabı temizledikten sonra biri rafları karıştırdı.",
        },
        {
          id: "m5",
          sender: "them",
          time: "12:44",
          text: "Hmm, I suppose that's possible.",
          textTr: "Hımm, sanırım mümkün.",
        },
        {
          id: "m6",
          sender: "me",
          time: "12:45",
          text: "How about giving each of us a shelf? I'll label them tonight.",
          textTr: "Her birimize bir raf verelim mi? Bu akşam etiketlerim.",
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
            title: "Calming words",
            titleTr: "Sakinleştiren sözler",
          },
          {
            id: "g2",
            title: "Words that add fuel",
            titleTr: "Ateşi körükleyen sözler",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "You always overreact.",
            groupIndex: 1,
          },
          {
            id: "p2",
            text: "Whatever, get over it.",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "I get why you're annoyed.",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "I would feel the same.",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "You're just as bad.",
            groupIndex: 1,
          },
          {
            id: "p6",
            text: "Can we work this out?",
            groupIndex: 0,
          },
        ],
        hint: "Always, whatever ve suçlamalar gerilimi artırır.",
      },
      tips: [
        {
          en: "Name the feeling before you offer a solution.",
          tr: "Çözüm sunmadan önce duyguyu dile getir.",
        },
        {
          en: "Avoid always and never.",
          tr: "Always ve never kullanmaktan kaçın.",
        },
        {
          en: "Suggest one small practical step.",
          tr: "Küçük ve uygulanabilir bir adım öner.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "'That's not on' means...",
          options: [
            "that's unacceptable",
            "that's not here",
            "that's switched off",
          ],
          correctIndex: 0,
          hint: "İngiliz İngilizcesinde bir onaylamama kalıbı.",
        },
        {
          id: "t1-q2",
          prompt: "Why avoid 'You always...'?",
          options: [
            "It is too formal.",
            "It refers to the future.",
            "It sounds like an attack.",
          ],
          correctIndex: 2,
          hint: "Genelleme karşıdakini savunmaya iter.",
        },
        {
          id: "t1-q3",
          prompt: "What does 'work out' mean here?",
          options: ["leave the office", "go to the gym", "solve or understand"],
          correctIndex: 2,
          hint: "Birlikte çözüm bulmak.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "Somebody ate my dinner!",
          options: [
            "That's really annoying. Shall we talk tonight?",
            "You always complain about food.",
            "Was it tasty?",
          ],
          correctIndex: 0,
          hint: "Duyguyu kabul edip çözüm öner.",
        },
        {
          id: "t2-q2",
          prompt: "You're all against me!",
          options: [
            "We're not. Let's sort this out together.",
            "Yes, we voted on it.",
            "Against the wall?",
          ],
          correctIndex: 0,
          hint: "Sakinleştir.",
        },
        {
          id: "t2-q3",
          prompt: "How do we stop this happening?",
          options: [
            "We could each have a shelf.",
            "It stopped at the station.",
            "Happy to hear it.",
          ],
          correctIndex: 0,
          hint: "Uygulanabilir öneri ver.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["annoyed", "understand", "are", "you", "I", "why"],
          answer: ["I", "understand", "why", "you", "are", "annoyed"],
          hint: "Türkçesi: Neden sinirlendiğini anlıyorum.",
        },
        {
          id: "t3-q2",
          words: ["have", "could", "shelf", "We", "our", "own", "each"],
          answer: ["We", "could", "each", "have", "our", "own", "shelf"],
          hint: "Türkçesi: Her birimizin kendi rafı olabilir.",
        },
        {
          id: "t3-q3",
          words: ["work", "we", "together", "Can", "this", "out"],
          answer: ["Can", "we", "work", "this", "out", "together"],
          hint: "Türkçesi: Bunu birlikte çözebilir miyiz?",
        },
      ],
    },
  },
  {
    id: "b2-writing-writing-a-product-description",
    level: "B2",
    title: "Ürün tanıtımı",
    titleEn: "Writing a product description",
    summary: "Learn how to write an honest, attractive product text.",
    summaryTr: "Bir ürünü abartmadan çekici kılmayı öğren.",
    glossary: {
      benefit: "fayda",
      bulb: "ampul",
      carved: "oymak",
      descriptions: "tanıtım",
      dull: "sıkıcı",
      features: "özellik",
      lamp: "lamba",
      lamps: "lamba",
      list: "sıralamak",
      local: "yerel",
      soft: "yumuşak",
      waking: "uyandırmak",
      walnut: "ceviz",
      wooden: "ahşap",
    },
    model: {
      contactName: "Shop Owner Greta",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "14:42",
          text: "I make wooden lamps, but my online descriptions are dull. Any advice?",
          textTr:
            "Ahşap lambalar yapıyorum ama internetteki tanıtımlarım sıkıcı. Bir tavsiyen var mı?",
        },
        {
          id: "m2",
          sender: "me",
          time: "14:44",
          text: "You list features. Customers want to know what those features do for them.",
          textTr:
            "Özellikleri sıralıyorsun. Müşteriler o özelliklerin onlara ne kazandırdığını bilmek ister.",
        },
        {
          id: "m3",
          sender: "them",
          time: "14:45",
          text: "For example, it has a warm 5-watt bulb.",
          textTr: "Örneğin 5 vatlık, sıcak ışıklı bir ampulü var.",
        },
        {
          id: "m4",
          sender: "me",
          time: "14:47",
          text: "Turn it into a benefit: Its soft light lets you read without waking your partner.",
          textTr:
            "Onu bir faydaya dönüştür: Yumuşak ışığı, eşini uyandırmadan okumanı sağlar.",
        },
        {
          id: "m5",
          sender: "them",
          time: "14:48",
          text: "Oh, I'd buy that! Can I say it's the best lamp in the world?",
          textTr: "Oo, bunu alırdım! Dünyanın en iyi lambası diyebilir miyim?",
        },
        {
          id: "m6",
          sender: "me",
          time: "14:49",
          text: "Nobody believes that. Say it's carved by hand from local walnut.",
          textTr: "Buna kimse inanmaz. Yerel cevizden elle oyulduğunu söyle.",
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
            title: "Features",
            titleTr: "Özellikler",
          },
          {
            id: "g2",
            title: "Benefits",
            titleTr: "Faydalar",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "It fits on any small table.",
            groupIndex: 1,
          },
          {
            id: "p2",
            text: "It's 30 centimetres tall.",
            groupIndex: 0,
          },
          {
            id: "p3",
            text: "It weighs one kilo.",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "You'll never change a bulb again.",
            groupIndex: 1,
          },
          {
            id: "p5",
            text: "You can read in peace.",
            groupIndex: 1,
          },
          {
            id: "p6",
            text: "It has a 5-watt bulb.",
            groupIndex: 0,
          },
        ],
        hint: "Faydalar müşterinin hayatında neyin değiştiğini söyler.",
      },
      tips: [
        {
          en: "Translate every feature into a benefit.",
          tr: "Her özelliği bir faydaya çevir.",
        },
        {
          en: "Choose exact details over big claims.",
          tr: "Büyük iddialar yerine kesin ayrıntıları seç.",
        },
        {
          en: "Write to one person: you.",
          tr: "Tek bir kişiye seslen: you.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "Which is a benefit?",
          options: [
            "It is made of walnut.",
            "You can read without waking anyone.",
            "The cable is two metres.",
          ],
          correctIndex: 1,
          hint: "Müşterinin kazancını anlatan cümle.",
        },
        {
          id: "t1-q2",
          prompt: "Why avoid 'best in the world'?",
          options: [
            "People don't believe it.",
            "It is hard to spell.",
            "It is too modest.",
          ],
          correctIndex: 0,
          hint: "Kanıtlanamayan bir iddia.",
        },
        {
          id: "t1-q3",
          prompt: "What does 'dull' mean?",
          options: ["too expensive", "very bright", "not interesting"],
          correctIndex: 2,
          hint: "Tanıtımların sorunu buydu.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "It has a warm 5-watt bulb.",
          options: [
            "Five is enough for me.",
            "Then open the window.",
            "What does that do for the customer?",
          ],
          correctIndex: 2,
          hint: "Özelliği faydaya dönüştürmeyi teşvik et.",
        },
        {
          id: "t2-q2",
          prompt: "Can I say it's the best ever?",
          options: [
            "You can say it backwards.",
            "I'd use a real detail instead.",
            "Ever is not a lamp.",
          ],
          correctIndex: 1,
          hint: "İddia yerine öneri sun.",
        },
        {
          id: "t2-q3",
          prompt: "Who made it?",
          options: [
            "It was made last spring.",
            "You made me laugh.",
            "A local artist carved it by hand.",
          ],
          correctIndex: 2,
          hint: "Kişi soruluyor.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["read", "soft", "helps", "Its", "light", "you"],
          answer: ["Its", "soft", "light", "helps", "you", "read"],
          hint: "Türkçesi: Yumuşak ışığı okumana yardımcı olur.",
        },
        {
          id: "t3-q2",
          words: ["benefits", "know", "to", "Customers", "the", "want"],
          answer: ["Customers", "want", "to", "know", "the", "benefits"],
          hint: "Türkçesi: Müşteriler faydaları bilmek ister.",
        },
        {
          id: "t3-q3",
          words: ["is", "It", "from", "hand", "walnut", "by", "carved"],
          answer: ["It", "is", "carved", "by", "hand", "from", "walnut"],
          hint: "Türkçesi: Cevizden elle oyulmuştur.",
        },
      ],
    },
  },
  {
    id: "b2-writing-preparing-interview-questions",
    level: "B2",
    title: "Röportaj soruları",
    titleEn: "Preparing interview questions",
    summary: "Learn how to write good interview questions.",
    summaryTr: "Açık uçlu ve derin sorular yazmayı öğren.",
    glossary: {
      abandon: "bırakmak",
      answered: "cevaplamak",
      depends: "bağlı olmak",
      follow: "devam",
      interviewing: "röportaj yapmak",
      mind: "akıl",
      mountain: "dağ",
      precisely: "kesinlikle",
      prepare: "hazırlamak",
      ready: "hazır",
      rescuer: "kurtarma görevlisi",
      rings: "çalmak",
    },
    model: {
      contactName: "Podcast Host Leila",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "16:18",
          text: "I'm interviewing a mountain rescuer. My first question is: Do you like your job?",
          textTr:
            "Bir dağ kurtarma görevlisiyle röportaj yapacağım. İlk sorum: İşinizi seviyor musunuz?",
        },
        {
          id: "m2",
          sender: "me",
          time: "16:20",
          text: "He'll just say yes. Try a question which can't be answered in one word.",
          textTr:
            "Sadece evet der. Tek kelimeyle cevaplanamayan bir soru dene.",
        },
        {
          id: "m3",
          sender: "them",
          time: "16:22",
          text: "What goes through your mind when the phone rings at night?",
          textTr: "Gece telefon çaldığında aklınızdan neler geçiyor?",
        },
        {
          id: "m4",
          sender: "me",
          time: "16:23",
          text: "Now that's a story waiting to happen! What's your follow-up?",
          textTr: "İşte bu, anlatılmayı bekleyen bir hikâye! Devam sorun ne?",
        },
        {
          id: "m5",
          sender: "them",
          time: "16:24",
          text: "I don't know. It depends on what he says.",
          textTr: "Bilmiyorum. Ne söyleyeceğine bağlı.",
        },
        {
          id: "m6",
          sender: "me",
          time: "16:26",
          text: "Precisely. Prepare five questions, but be ready to abandon them.",
          textTr:
            "Kesinlikle. Beş soru hazırla ama onları bırakmaya da hazır ol.",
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
            title: "Open questions",
            titleTr: "Açık uçlu sorular",
          },
          {
            id: "g2",
            title: "Closed questions",
            titleTr: "Kapalı uçlu sorular",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "How did that change you?",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "Are you married?",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "What goes through your mind?",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "Tell me about the worst night.",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "Do you like your job?",
            groupIndex: 1,
          },
          {
            id: "p6",
            text: "Is it dangerous?",
            groupIndex: 1,
          },
        ],
        hint: "Kapalı sorular evet veya hayır ile cevaplanır.",
      },
      tips: [
        {
          en: "Begin with what, how or tell me about.",
          tr: "What, how veya tell me about ile başla.",
        },
        {
          en: "Research the person first.",
          tr: "Önce kişiyi araştır.",
        },
        {
          en: "Listen, and let the answer guide you.",
          tr: "Dinle ve cevabın seni yönlendirmesine izin ver.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "Which question will get a longer answer?",
          options: [
            "Is it cold up there?",
            "How did you deal with the fear?",
            "Were you afraid?",
          ],
          correctIndex: 1,
          hint: "Evet veya hayır ile bitmeyeni seç.",
        },
        {
          id: "t1-q2",
          prompt: "What is a 'follow-up'?",
          options: [
            "a person behind you",
            "a question based on the answer",
            "the first question",
          ],
          correctIndex: 1,
          hint: "Verilen cevaba bağlıdır.",
        },
        {
          id: "t1-q3",
          prompt: "What does 'abandon' mean here?",
          options: ["write down", "repeat often", "leave behind"],
          correctIndex: 2,
          hint: "Hazır soruları bırakmak.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "My question is: Do you like your job?",
          options: [
            "It's a job, not a question.",
            "Try something more open.",
            "Yes, I like yours too.",
          ],
          correctIndex: 1,
          hint: "Soruyu geliştirmeyi öner.",
        },
        {
          id: "t2-q2",
          prompt: "What's your follow-up?",
          options: [
            "Up is a direction.",
            "He followed me upstairs.",
            "It depends on his answer.",
          ],
          correctIndex: 2,
          hint: "Mesajlaşmadaki yaklaşımı hatırla.",
        },
        {
          id: "t2-q3",
          prompt: "How many questions should I prepare?",
          options: [
            "Five or so, and stay flexible.",
            "At least a kilo.",
            "Many people prepare dinner.",
          ],
          correctIndex: 0,
          hint: "Sayı ve yaklaşım öner.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["that", "change", "you", "did", "night", "How"],
          answer: ["How", "did", "that", "night", "change", "you"],
          hint: "Türkçesi: O gece seni nasıl değiştirdi?",
        },
        {
          id: "t3-q2",
          words: ["question", "your", "the", "guide", "Let", "answer", "next"],
          answer: ["Let", "the", "answer", "guide", "your", "next", "question"],
          hint: "Türkçesi: Cevabın sonraki sorunu yönlendirmesine izin ver.",
        },
        {
          id: "t3-q3",
          words: ["Try", "more", "open", "a", "question", "much"],
          answer: ["Try", "a", "much", "more", "open", "question"],
          hint: "Türkçesi: Çok daha açık uçlu bir soru dene.",
        },
      ],
    },
  },
  {
    id: "b2-writing-editing-a-newsletter",
    level: "B2",
    title: "Bülten yazısı",
    titleEn: "Editing a newsletter",
    summary: "Learn how to cut and sharpen a text.",
    summaryTr: "Uzun bir metni okunur ve kısa hale getirmeyi öğren.",
    glossary: {
      bet: "bahse girmek",
      cancelled: "iptal etmek",
      due: "dolayı",
      event: "etkinlik",
      except: "dışında",
      fact: "gerçek",
      hardly: "neredeyse hiç",
      hunt: "avlamak",
      idea: "fikir",
      lose: "kaybetmek",
      losing: "kaybetmek",
      newsletter: "bülten",
      phrases: "ifade",
      single: "tek",
    },
    model: {
      contactName: "Newsletter Team",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "14:56",
          text: "Our newsletter is 900 words, and hardly anyone reads to the end.",
          textTr:
            "Bültenimiz 900 kelime ve neredeyse kimse sonuna kadar okumuyor.",
        },
        {
          id: "m2",
          sender: "me",
          time: "14:57",
          text: "Listen to this: Due to the fact that it was raining, the event was cancelled.",
          textTr:
            "Şunu dinle: Yağmur yağıyor olması gerçeğinden dolayı etkinlik iptal edildi.",
        },
        {
          id: "m3",
          sender: "them",
          time: "14:59",
          text: "What's wrong with it?",
          textTr: "Nesi yanlış?",
        },
        {
          id: "m4",
          sender: "me",
          time: "15:01",
          text: "Nothing, except that because says the same thing in one word.",
          textTr:
            "Hiçbir şeyi, sadece because aynı şeyi tek kelimeyle söylüyor.",
        },
        {
          id: "m5",
          sender: "them",
          time: "15:03",
          text: "So we should hunt for phrases like that?",
          textTr: "Yani böyle ifadeleri mi avlamalıyız?",
        },
        {
          id: "m6",
          sender: "me",
          time: "15:05",
          text: "Yes. I bet we can lose 300 words without losing a single idea.",
          textTr:
            "Evet. Bahse girerim tek bir fikir kaybetmeden 300 kelime atabiliriz.",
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
            title: "Wordy",
            titleTr: "Sözü uzatan",
          },
          {
            id: "g2",
            title: "Concise",
            titleTr: "Kısa ve öz",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "due to the fact that",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "if",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "because",
            groupIndex: 1,
          },
          {
            id: "p4",
            text: "now",
            groupIndex: 1,
          },
          {
            id: "p5",
            text: "at this point in time",
            groupIndex: 0,
          },
          {
            id: "p6",
            text: "in the event that",
            groupIndex: 0,
          },
        ],
        hint: "Tek kelimeler kısa ve özdür.",
      },
      tips: [
        {
          en: "Replace long phrases with single words.",
          tr: "Uzun ifadeleri tek kelimelerle değiştir.",
        },
        {
          en: "Put the main news in the first line.",
          tr: "Ana haberi ilk satıra koy.",
        },
        {
          en: "Read it aloud to find slow parts.",
          tr: "Ağır bölümleri bulmak için sesli oku.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "'At this point in time' can become...",
          options: ["never", "on time", "now"],
          correctIndex: 2,
          hint: "Tek kelimelik karşılığını bul.",
        },
        {
          id: "t1-q2",
          prompt: "What does 'concise' mean?",
          options: ["short and clear", "funny and rude", "long and detailed"],
          correctIndex: 0,
          hint: "İyi bültenin özelliği.",
        },
        {
          id: "t1-q3",
          prompt: "Which sentence is better?",
          options: [
            "The event was the subject of a cancellation.",
            "We cancelled the event because of rain.",
            "A decision to cancel was taken by us.",
          ],
          correctIndex: 1,
          hint: "Kısa ve etken cümleyi seç.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "Hardly anyone reads to the end.",
          options: [
            "Then let's make it shorter.",
            "The end is very hard.",
            "Everyone hardly reads.",
          ],
          correctIndex: 0,
          hint: "Çözüm öner.",
        },
        {
          id: "t2-q2",
          prompt: "What's wrong with this phrase?",
          options: [
            "It's not wrong, it's left.",
            "The phrase is on holiday.",
            "One word could replace it.",
          ],
          correctIndex: 2,
          hint: "Uzunluk sorununu belirt.",
        },
        {
          id: "t2-q3",
          prompt: "How much can we cut?",
          options: [
            "With sharp scissors.",
            "About a third of it.",
            "It costs too much.",
          ],
          correctIndex: 1,
          hint: "Miktar soruluyor.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["word", "replace", "whole", "phrase", "could", "One", "the"],
          answer: ["One", "word", "could", "replace", "the", "whole", "phrase"],
          hint: "Türkçesi: Bir kelime tüm ifadenin yerini alabilir.",
        },
        {
          id: "t3-q2",
          words: ["Read", "slow", "parts", "it", "to", "aloud", "find"],
          answer: ["Read", "it", "aloud", "to", "find", "slow", "parts"],
          hint: "Türkçesi: Ağır bölümleri bulmak için sesli oku.",
        },
        {
          id: "t3-q3",
          words: ["the", "in", "the", "main", "news", "first", "Put", "line"],
          answer: ["Put", "the", "main", "news", "in", "the", "first", "line"],
          hint: "Türkçesi: Ana haberi ilk satıra koy.",
        },
      ],
    },
  },
  {
    id: "b2-writing-a-letter-of-regret",
    level: "B2",
    title: "Pişmanlık mektubu",
    titleEn: "A letter of regret",
    summary: "Learn how to write about regrets and what might have been.",
    summaryTr: "Geçmişteki bir hatayı üçüncü tip koşulla anlatmayı öğren.",
    glossary: {
      ashamed: "utanmış",
      explained: "açıklamak",
      graduation: "mezuniyet",
      late: "geç",
      lost: "kaybetmek",
      meaning: "niyetinde olmak",
      pride: "gurur",
      spoil: "bozmak",
      understood: "anlamak",
      wish: "keşke demek",
      wonder: "merak etmek",
    },
    model: {
      contactName: "Cousin Bora",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "me",
          time: "10:43",
          text: "I've been meaning to write this for years. I wish I had come to your graduation.",
          textTr:
            "Bunu yıllardır yazmak istiyordum. Keşke mezuniyetine gelseydim.",
        },
        {
          id: "m2",
          sender: "them",
          time: "10:45",
          text: "I did wonder why you never explained.",
          textTr: "Neden hiç açıklamadığını merak etmiştim.",
        },
        {
          id: "m3",
          sender: "me",
          time: "10:47",
          text: "I was ashamed. I had just lost my job, and I didn't want to spoil your day.",
          textTr:
            "Utanıyordum. İşimi yeni kaybetmiştim ve gününü bozmak istemedim.",
        },
        {
          id: "m4",
          sender: "them",
          time: "10:49",
          text: "If you'd told me, I would have understood.",
          textTr: "Söyleseydin anlardım.",
        },
        {
          id: "m5",
          sender: "me",
          time: "10:51",
          text: "I know that now. I shouldn't have let pride get in the way.",
          textTr:
            "Şimdi biliyorum. Gururumun araya girmesine izin vermemeliydim.",
        },
        {
          id: "m6",
          sender: "them",
          time: "10:52",
          text: "Thank you for telling me. It's not too late for that dinner, you know.",
          textTr: "Söylediğin için sağ ol. O yemek için geç değil, biliyorsun.",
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
            title: "Regret",
            titleTr: "Pişmanlık",
          },
          {
            id: "g2",
            title: "Moving forward",
            titleTr: "İleriye bakma",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "Let's have that dinner.",
            groupIndex: 1,
          },
          {
            id: "p2",
            text: "I shouldn't have lied.",
            groupIndex: 0,
          },
          {
            id: "p3",
            text: "I'd like to make it up to you.",
            groupIndex: 1,
          },
          {
            id: "p4",
            text: "If only I'd called you.",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "It's not too late.",
            groupIndex: 1,
          },
          {
            id: "p6",
            text: "I wish I had come.",
            groupIndex: 0,
          },
        ],
        hint: "Pişmanlık geçmişi, ikinci grup geleceği anlatır.",
      },
      tips: [
        {
          en: "Use I wish + past perfect for past regrets.",
          tr: "Geçmiş pişmanlıklar için I wish + past perfect kullan.",
        },
        {
          en: "Explain, but don't make excuses.",
          tr: "Açıkla ama bahane üretme.",
        },
        {
          en: "End with a step towards the future.",
          tr: "Geleceğe dönük bir adımla bitir.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "'I wish I had come' means...",
          options: [
            "I came, and I was happy.",
            "I want to come tomorrow.",
            "I didn't come, and I regret it.",
          ],
          correctIndex: 2,
          hint: "Gerçekleşmemiş bir geçmişi anlatır.",
        },
        {
          id: "t1-q2",
          prompt: "Complete: If you had told me, I ___ understood.",
          options: ["had", "would have", "will have"],
          correctIndex: 1,
          hint: "Üçüncü tip koşul cümlesi.",
        },
        {
          id: "t1-q3",
          prompt: "What does 'make it up to you' mean?",
          options: [
            "do something good to repair harm",
            "invent a story for you",
            "put make-up on you",
          ],
          correctIndex: 0,
          hint: "Bir hatayı telafi etmek.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "Why did you never explain?",
          options: [
            "Never is a long time.",
            "I explained it to a tree.",
            "I was ashamed, and I'm sorry.",
          ],
          correctIndex: 2,
          hint: "Dürüst bir açıklama yap.",
        },
        {
          id: "t2-q2",
          prompt: "I would have understood.",
          options: [
            "I know. I should have trusted you.",
            "I'm standing under it.",
            "You understand French well.",
          ],
          correctIndex: 0,
          hint: "Hatanı kabul et.",
        },
        {
          id: "t2-q3",
          prompt: "It's not too late, you know.",
          options: [
            "I was late yesterday, too.",
            "Then let me cook you dinner.",
            "It's nearly midnight here.",
          ],
          correctIndex: 1,
          hint: "Geleceğe yönelik adım at.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["wish", "you", "I", "had", "called", "I", "earlier"],
          answer: ["I", "wish", "I", "had", "called", "you", "earlier"],
          hint: "Türkçesi: Keşke seni daha önce arasaydım.",
        },
        {
          id: "t3-q2",
          words: ["let", "shouldn't", "have", "win", "pride", "I"],
          answer: ["I", "shouldn't", "have", "let", "pride", "win"],
          hint: "Türkçesi: Gururun kazanmasına izin vermemeliydim.",
        },
        {
          id: "t3-q3",
          words: ["understood", "have", "You", "would", "completely", "me"],
          answer: ["You", "would", "have", "understood", "me", "completely"],
          hint: "Türkçesi: Beni tamamen anlardın.",
        },
      ],
    },
  },
  {
    id: "b2-writing-recommending-a-colleague",
    level: "B2",
    title: "Referans olmak",
    titleEn: "Recommending a colleague",
    summary: "Learn how to write a convincing recommendation.",
    summaryTr: "Bir iş arkadaşını inandırıcı biçimde önermeyi öğren.",
    glossary: {
      become: "olmak",
      delegating: "görev dağıtmak",
      entire: "bütün",
      flawlessly: "kusursuzca",
      guide: "rehber",
      led: "yönetmek",
      museum: "müze",
      overnight: "bir gecede",
      reference: "referans",
      side: "yan",
      stand: "durmak",
    },
    model: {
      contactName: "Hiring Manager Stefan",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "13:25",
          text: "Lale gave me your name as a reference. How do you know her?",
          textTr:
            "Lale referans olarak adınızı verdi. Onu nereden tanıyorsunuz?",
        },
        {
          id: "m2",
          sender: "me",
          time: "13:26",
          text: "We worked side by side for three years at a small museum.",
          textTr: "Küçük bir müzede üç yıl yan yana çalıştık.",
        },
        {
          id: "m3",
          sender: "them",
          time: "13:27",
          text: "What makes her stand out?",
          textTr: "Onu öne çıkaran nedir?",
        },
        {
          id: "m4",
          sender: "me",
          time: "13:29",
          text: "When our guide fell ill, she learned the entire tour overnight and led it flawlessly.",
          textTr:
            "Rehberimiz hastalanınca turun tamamını bir gecede öğrenip kusursuz biçimde yönetti.",
        },
        {
          id: "m5",
          sender: "them",
          time: "13:30",
          text: "Is there anything she needs to work on?",
          textTr: "Geliştirmesi gereken bir şey var mı?",
        },
        {
          id: "m6",
          sender: "me",
          time: "13:32",
          text: "She used to take on too much, but she has become much better at delegating.",
          textTr:
            "Eskiden fazla iş üstlenirdi ama görev dağıtma konusunda çok gelişti.",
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
            title: "Convincing",
            titleTr: "İnandırıcı",
          },
          {
            id: "g2",
            title: "Too general",
            titleTr: "Fazla genel",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "She led a team of eight.",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "She learned the tour overnight.",
            groupIndex: 0,
          },
          {
            id: "p3",
            text: "She is very nice.",
            groupIndex: 1,
          },
          {
            id: "p4",
            text: "Everybody likes her.",
            groupIndex: 1,
          },
          {
            id: "p5",
            text: "Visitors asked for her by name.",
            groupIndex: 0,
          },
          {
            id: "p6",
            text: "She is good at everything.",
            groupIndex: 1,
          },
        ],
        hint: "Genel sözler herkes için söylenebilir.",
      },
      tips: [
        {
          en: "Say how long and in what role you worked together.",
          tr: "Ne kadar süre ve hangi görevde birlikte çalıştığınızı yaz.",
        },
        {
          en: "Tell one short story that proves a quality.",
          tr: "Bir özelliği kanıtlayan kısa bir hikâye anlat.",
        },
        {
          en: "Mention a weakness that has improved.",
          tr: "Gelişme gösteren bir zayıf yönden söz et.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What does 'delegate' mean?",
          options: [
            "work through the night",
            "give tasks to others",
            "lead a museum tour",
          ],
          correctIndex: 1,
          hint: "Her şeyi tek başına yapmamak.",
        },
        {
          id: "t1-q2",
          prompt: "What does 'stand out' mean?",
          options: [
            "wait outside",
            "be noticeably better",
            "stay on your feet",
          ],
          correctIndex: 1,
          hint: "Öne çıkmak anlamında.",
        },
        {
          id: "t1-q3",
          prompt: "Why mention a weakness at all?",
          options: [
            "It makes the letter funny.",
            "It makes the reference believable.",
            "It stops her getting the job.",
          ],
          correctIndex: 1,
          hint: "Dürüstlük güven verir.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "How do you know her?",
          options: [
            "We worked together at a museum.",
            "She knows me by heart.",
            "I know her how.",
          ],
          correctIndex: 0,
          hint: "İlişkiyi açıkla.",
        },
        {
          id: "t2-q2",
          prompt: "What makes her stand out?",
          options: [
            "It was made by her.",
            "She stays calm when plans change.",
            "She stands near the door.",
          ],
          correctIndex: 1,
          hint: "Ayırt edici özelliği yaz.",
        },
        {
          id: "t2-q3",
          prompt: "Any weaknesses?",
          options: [
            "She has learned to delegate more.",
            "Yes, twice a week.",
            "Her weak tea, perhaps.",
          ],
          correctIndex: 0,
          hint: "Gelişen bir yönü anlat.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["the", "learned", "overnight", "tour", "entire", "She"],
          answer: ["She", "learned", "the", "entire", "tour", "overnight"],
          hint: "Türkçesi: Turun tamamını bir gecede öğrendi.",
        },
        {
          id: "t3-q2",
          words: ["by", "years", "side", "worked", "We", "side", "for"],
          answer: ["We", "worked", "side", "by", "side", "for", "years"],
          hint: "Türkçesi: Yıllarca yan yana çalıştık.",
        },
        {
          id: "t3-q3",
          words: ["at", "become", "has", "delegating", "She", "better"],
          answer: ["She", "has", "become", "better", "at", "delegating"],
          hint: "Türkçesi: Görev dağıtma konusunda gelişti.",
        },
      ],
    },
  },
  {
    id: "b2-writing-writing-a-fundraising-appeal",
    level: "B2",
    title: "Bağış çağrısı",
    titleEn: "Writing a fundraising appeal",
    summary: "Learn how to write an honest appeal for donations.",
    summaryTr: "Okuru bağışa yönelten dürüst bir çağrı yazmayı öğren.",
    glossary: {
      agreed: "kabul etmek",
      appeal: "çağrı",
      difference: "fark",
      donations: "bağış",
      fair: "adil",
      fetch: "getirmek",
      huge: "dev",
      introduce: "tanıtmak",
      lack: "yoksun olmak",
      millions: "milyon",
      powerless: "çaresiz",
      strength: "güç",
      suffering: "acı",
    },
    model: {
      contactName: "Charity Team",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "14:33",
          text: "Our appeal begins: Millions of people lack clean water. Donations are low.",
          textTr:
            "Çağrımız şöyle başlıyor: Milyonlarca insan temiz sudan yoksun. Bağışlar düşük.",
        },
        {
          id: "m2",
          sender: "me",
          time: "14:35",
          text: "Huge numbers can make readers feel powerless. Introduce one person.",
          textTr:
            "Dev sayılar okuru çaresiz hissettirebilir. Tek bir kişiyi tanıtın.",
        },
        {
          id: "m3",
          sender: "them",
          time: "14:37",
          text: "Amina walks two hours every morning to fetch water.",
          textTr: "Amina su getirmek için her sabah iki saat yürüyor.",
        },
        {
          id: "m4",
          sender: "me",
          time: "14:39",
          text: "Now show the difference: Twenty pounds brings a tap to her street.",
          textTr:
            "Şimdi farkı göster: Yirmi pound, sokağına bir musluk getirir.",
        },
        {
          id: "m5",
          sender: "them",
          time: "14:40",
          text: "Is it fair to use her story?",
          textTr: "Hikâyesini kullanmak adil mi?",
        },
        {
          id: "m6",
          sender: "me",
          time: "14:42",
          text: "Only if she has agreed, and we must show her strength, not just her suffering.",
          textTr:
            "Ancak kabul ettiyse; yalnızca acısını değil, gücünü de göstermeliyiz.",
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
            title: "Moving the reader",
            titleTr: "Okuru etkileyen",
          },
          {
            id: "g2",
            title: "Losing the reader",
            titleTr: "Okuru uzaklaştıran",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "technical terms",
            groupIndex: 1,
          },
          {
            id: "p2",
            text: "a clear result for each pound",
            groupIndex: 0,
          },
          {
            id: "p3",
            text: "feelings of guilt",
            groupIndex: 1,
          },
          {
            id: "p4",
            text: "one person's story",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "endless statistics",
            groupIndex: 1,
          },
          {
            id: "p6",
            text: "a direct question",
            groupIndex: 0,
          },
        ],
        hint: "Suçluluk ve teknik dil okuru uzaklaştırır.",
      },
      tips: [
        {
          en: "Tell one true story with permission.",
          tr: "İzin alarak gerçek bir hikâye anlat.",
        },
        {
          en: "Show exactly what a donation does.",
          tr: "Bir bağışın tam olarak ne sağladığını göster.",
        },
        {
          en: "Respect the people you describe.",
          tr: "Anlattığın insanlara saygı göster.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What does 'powerless' mean?",
          options: [
            "without electricity bills",
            "very strong",
            "unable to change anything",
          ],
          correctIndex: 2,
          hint: "Dev sayıların yarattığı his.",
        },
        {
          id: "t1-q2",
          prompt: "Which line shows a clear result?",
          options: [
            "Water is important to life.",
            "Twenty pounds brings a tap to her street.",
            "Every little helps, they say.",
          ],
          correctIndex: 1,
          hint: "Bağışla sonucu bağlayan cümle.",
        },
        {
          id: "t1-q3",
          prompt: "Complete: Millions of people ___ clean water.",
          options: ["miss to", "lack", "absent"],
          correctIndex: 1,
          hint: "Yoksun olmak anlamındaki fiil.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "Why are donations low?",
          options: [
            "They fell on the floor.",
            "Low is not high.",
            "Our numbers may feel too distant.",
          ],
          correctIndex: 2,
          hint: "Olası nedeni açıkla.",
        },
        {
          id: "t2-q2",
          prompt: "Is it fair to use her story?",
          options: [
            "It's fair and sunny.",
            "No, it's a long story.",
            "Yes, if she has agreed.",
          ],
          correctIndex: 2,
          hint: "Etik koşulu belirt.",
        },
        {
          id: "t2-q3",
          prompt: "What does twenty pounds do?",
          options: [
            "It does nothing on Sundays.",
            "It brings clean water to a street.",
            "It weighs about nine kilos.",
          ],
          correctIndex: 1,
          hint: "Bağışın sonucunu göster.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["reader", "person", "one", "the", "to", "Introduce"],
          answer: ["Introduce", "one", "person", "to", "the", "reader"],
          hint: "Türkçesi: Okura tek bir kişiyi tanıt.",
        },
        {
          id: "t3-q2",
          words: ["walks", "She", "fetch", "water", "hours", "to", "two"],
          answer: ["She", "walks", "two", "hours", "to", "fetch", "water"],
          hint: "Türkçesi: Su getirmek için iki saat yürüyor.",
        },
        {
          id: "t3-q3",
          words: ["respect", "We", "show", "must", "strength", "her", "for"],
          answer: ["We", "must", "show", "respect", "for", "her", "strength"],
          hint: "Türkçesi: Gücüne saygı göstermeliyiz.",
        },
      ],
    },
  },
  {
    id: "b2-writing-proposing-a-compromise",
    level: "B2",
    title: "Anlaşma teklifi",
    titleEn: "Proposing a compromise",
    summary: "Learn how to propose a compromise in writing.",
    summaryTr: "İki tarafın da kabul edeceği bir orta yol yazmayı öğren.",
    glossary: {
      against: "karşı",
      hesitation: "tereddüt",
      lease: "kira sözleşmesi",
      location: "yer",
      losses: "kayıp",
      rented: "kiralamak",
      shop: "dükkân",
      sign: "imzalamak",
      timing: "zamanlama",
      trial: "deneme",
      worries: "endişelendirmek",
    },
    model: {
      contactName: "Business Partner Ana",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "13:27",
          text: "I want to open a second shop this year. You keep saying no.",
          textTr:
            "Bu yıl ikinci dükkânı açmak istiyorum. Sen sürekli hayır diyorsun.",
        },
        {
          id: "m2",
          sender: "me",
          time: "13:28",
          text: "I'm not against it. What worries me is the timing, not the idea itself.",
          textTr:
            "Karşı değilim. Beni endişelendiren fikrin kendisi değil, zamanlaması.",
        },
        {
          id: "m3",
          sender: "them",
          time: "13:29",
          text: "If we wait, someone else will take the location.",
          textTr: "Beklersek yeri başkası kapar.",
        },
        {
          id: "m4",
          sender: "me",
          time: "13:30",
          text: "What if we rented it for three months as a trial?",
          textTr: "Deneme amaçlı üç aylığına kiralasak?",
        },
        {
          id: "m5",
          sender: "them",
          time: "13:32",
          text: "And if it goes well?",
          textTr: "Ya iyi giderse?",
        },
        {
          id: "m6",
          sender: "me",
          time: "13:34",
          text: "Then I'd sign a longer lease without hesitation. If not, our losses would be small.",
          textTr:
            "O zaman tereddüt etmeden daha uzun bir sözleşme imzalarım. Gitmezse kaybımız az olur.",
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
            title: "Interests",
            titleTr: "Asıl kaygılar",
          },
          {
            id: "g2",
            title: "Compromises",
            titleTr: "Uzlaşma önerileri",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "Let's test it on Saturdays.",
            groupIndex: 1,
          },
          {
            id: "p2",
            text: "How about sharing the space?",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "Our savings are limited.",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "We could rent it for three months.",
            groupIndex: 1,
          },
          {
            id: "p5",
            text: "We might lose the location.",
            groupIndex: 0,
          },
          {
            id: "p6",
            text: "I'm worried about the timing.",
            groupIndex: 0,
          },
        ],
        hint: "Uzlaşma önerileri could, let's veya how about ile başlar.",
      },
      tips: [
        {
          en: "Separate the idea from the worry.",
          tr: "Fikri endişeden ayır.",
        },
        {
          en: "Suggest a test before a big decision.",
          tr: "Büyük bir karardan önce deneme öner.",
        },
        {
          en: "Say what happens in each case.",
          tr: "Her durumda ne olacağını yaz.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What is a 'trial'?",
          options: ["a long journey", "a short test", "a final decision"],
          correctIndex: 1,
          hint: "Üç aylık kiralamanın amacı.",
        },
        {
          id: "t1-q2",
          prompt: "What does 'without hesitation' mean?",
          options: ["sadly", "without money", "immediately"],
          correctIndex: 2,
          hint: "Tereddüt etmemekle ilgilidir.",
        },
        {
          id: "t1-q3",
          prompt: "Complete: What ___ we rented it for a month?",
          options: ["if", "do", "about"],
          correctIndex: 0,
          hint: "Öneri kalıbı, geçmiş zamanla kullanılır.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "You keep saying no.",
          options: [
            "No, I never say that word.",
            "It's the timing that worries me.",
            "I keep it in a drawer.",
          ],
          correctIndex: 1,
          hint: "Gerçek kaygını açıkla.",
        },
        {
          id: "t2-q2",
          prompt: "What if someone takes the shop?",
          options: [
            "We could rent it for a trial period.",
            "Then call the police.",
            "Someone took my pen too.",
          ],
          correctIndex: 0,
          hint: "Orta yol öner.",
        },
        {
          id: "t2-q3",
          prompt: "And if the trial fails?",
          options: [
            "It fell off the wall.",
            "Our losses would be small.",
            "I'd pass the exam.",
          ],
          correctIndex: 1,
          hint: "Olası sonucu belirt.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["the", "worries", "is", "It", "me", "that", "timing"],
          answer: ["It", "is", "the", "timing", "that", "worries", "me"],
          hint: "Türkçesi: Beni endişelendiren zamanlama.",
        },
        {
          id: "t3-q2",
          words: ["could", "for", "it", "rent", "three", "We", "months"],
          answer: ["We", "could", "rent", "it", "for", "three", "months"],
          hint: "Türkçesi: Orayı üç aylığına kiralayabiliriz.",
        },
        {
          id: "t3-q3",
          words: ["Let's", "the", "test", "decide", "before", "idea", "we"],
          answer: ["Let's", "test", "the", "idea", "before", "we", "decide"],
          hint: "Türkçesi: Karar vermeden önce fikri deneyelim.",
        },
      ],
    },
  },
  {
    id: "b2-writing-adjusting-your-tone",
    level: "B2",
    title: "Tonu ayarlamak",
    titleEn: "Adjusting your tone",
    summary: "Learn how to rewrite one message for different readers.",
    summaryTr: "Aynı mesajı farklı okurlara göre yeniden yazmayı öğren.",
    glossary: {
      both: "hem",
      clear: "net",
      client: "müşteri",
      demanding: "buyurgan",
      far: "şimdiye kadar",
      files: "dosya",
      formal: "resmî",
      neutral: "nötr",
      politer: "kibar",
      reply: "cevap",
      safest: "güvenli",
      useful: "faydalı",
    },
    model: {
      contactName: "Intern Felix",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "13:44",
          text: "I wrote to a client: Hey, can u send the files asap? No reply so far.",
          textTr:
            "Bir müşteriye şunu yazdım: Hey, can u send the files asap? Henüz cevap yok.",
        },
        {
          id: "m2",
          sender: "me",
          time: "13:45",
          text: "That's fine for a friend. For a client, I'd slow it down a little.",
          textTr: "Arkadaş için uygun. Müşteri için biraz yumuşatırdım.",
        },
        {
          id: "m3",
          sender: "them",
          time: "13:47",
          text: "How formal should I be?",
          textTr: "Ne kadar resmî olmalıyım?",
        },
        {
          id: "m4",
          sender: "me",
          time: "13:48",
          text: "Neutral is safest: Could you please send the files by Thursday?",
          textTr:
            "En güvenlisi nötr dil: Dosyaları perşembeye kadar gönderebilir misiniz lütfen?",
        },
        {
          id: "m5",
          sender: "them",
          time: "13:49",
          text: "Is asap really that bad?",
          textTr: "Asap gerçekten o kadar kötü mü?",
        },
        {
          id: "m6",
          sender: "me",
          time: "13:50",
          text: "It can sound demanding. A clear date is both politer and more useful.",
          textTr:
            "Buyurgan gelebilir. Net bir tarih hem daha kibar hem daha faydalıdır.",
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
            title: "To a client",
            titleTr: "Müşteriye",
          },
          {
            id: "g2",
            title: "To a friend",
            titleTr: "Arkadaşa",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "Cheers, mate!",
            groupIndex: 1,
          },
          {
            id: "p2",
            text: "I would be grateful for a reply.",
            groupIndex: 0,
          },
          {
            id: "p3",
            text: "Kind regards,",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "Gimme a sec.",
            groupIndex: 1,
          },
          {
            id: "p5",
            text: "Could you please send the files?",
            groupIndex: 0,
          },
          {
            id: "p6",
            text: "Can u send it?",
            groupIndex: 1,
          },
        ],
        hint: "Kısaltmalar ve argo arkadaşa uygundur.",
      },
      tips: [
        {
          en: "Match the tone of the person you write to.",
          tr: "Yazdığın kişinin tonuna uyum sağla.",
        },
        {
          en: "Replace asap with a real date.",
          tr: "Asap yerine gerçek bir tarih yaz.",
        },
        {
          en: "When unsure, choose neutral language.",
          tr: "Emin değilsen nötr bir dil seç.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What does 'neutral' tone mean?",
          options: ["full of jokes", "neither formal nor slangy", "very angry"],
          correctIndex: 1,
          hint: "İkisinin ortasında bir dildir.",
        },
        {
          id: "t1-q2",
          prompt: "Why can 'asap' annoy people?",
          options: [
            "It sounds like an order.",
            "It is a rude name.",
            "It means never.",
          ],
          correctIndex: 0,
          hint: "Demanding sözcüğünü hatırla.",
        },
        {
          id: "t1-q3",
          prompt: "Which is right for a new client?",
          options: ["Cheers, mate!", "Later!", "Kind regards,"],
          correctIndex: 2,
          hint: "Nötr ve saygılı kapanışı seç.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "Should I write 'u' to a client?",
          options: [
            "No, spell it out in full.",
            "U is a vowel.",
            "Yes, you write to me.",
          ],
          correctIndex: 0,
          hint: "Yazım kuralını öner.",
        },
        {
          id: "t2-q2",
          prompt: "How soon do you need it?",
          options: [
            "By Thursday, if possible.",
            "I need two of them.",
            "It's soon to be moon.",
          ],
          correctIndex: 0,
          hint: "Net bir tarih ver.",
        },
        {
          id: "t2-q3",
          prompt: "They haven't replied yet.",
          options: [
            "Try a politer message with a date.",
            "Shout at them in capitals.",
            "They replied to you tomorrow.",
          ],
          correctIndex: 0,
          hint: "Tonu düzeltmeyi öner.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["send", "files", "Could", "you", "today", "please", "the"],
          answer: ["Could", "you", "please", "send", "the", "files", "today"],
          hint: "Türkçesi: Dosyaları bugün gönderebilir misiniz lütfen?",
        },
        {
          id: "t3-q2",
          words: ["date", "much", "A", "useful", "clear", "is", "more"],
          answer: ["A", "clear", "date", "is", "much", "more", "useful"],
          hint: "Türkçesi: Net bir tarih çok daha faydalıdır.",
        },
        {
          id: "t3-q3",
          words: ["be", "would", "grateful", "reply", "for", "I", "a"],
          answer: ["I", "would", "be", "grateful", "for", "a", "reply"],
          hint: "Türkçesi: Cevabınız için minnettar olurum.",
        },
      ],
    },
  },
];
