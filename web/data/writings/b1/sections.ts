import type { WritingSection } from "@/data/writings/types";

export const b1WritingSections: WritingSection[] = [
  {
    id: "b1-writing-getting-back-in-touch",
    level: "B1",
    title: "Uzun zamandır yazmadığın arkadaş",
    titleEn: "Getting back in touch",
    summary: "Learn how to write to a friend after a long time.",
    summaryTr: "Uzun süredir görüşmediğin birine doğal biçimde yazmayı öğren.",
    glossary: {
      across: "karşısına",
      ages: "uzun zaman",
      believe: "inanmak",
      properly: "doğru dürüst",
      since: "-den beri",
      spring: "ilkbahar",
      surprise: "sürpriz",
      touch: "temas",
      vet: "veteriner",
    },
    model: {
      contactName: "Rachel",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "me",
          time: "17:50",
          text: "Hi Rachel, it's been ages! I came across our school photos yesterday and thought of you.",
          textTr:
            "Selam Rachel, uzun zaman oldu! Dün okul fotoğraflarımıza rastladım ve aklıma sen geldin.",
        },
        {
          id: "m2",
          sender: "them",
          time: "17:51",
          text: "What a lovely surprise! I can't believe it's been five years.",
          textTr: "Ne hoş bir sürpriz! Beş yıl olduğuna inanamıyorum.",
        },
        {
          id: "m3",
          sender: "me",
          time: "17:52",
          text: "I know! I'm sorry I haven't been in touch. Life got busy after I moved.",
          textTr:
            "Biliyorum! Haberleşemediğim için üzgünüm. Taşındıktan sonra hayat yoğunlaştı.",
        },
        {
          id: "m4",
          sender: "them",
          time: "17:54",
          text: "Same here. So, what have you been up to?",
          textTr: "Bende de öyle. Eee, neler yapıyorsun?",
        },
        {
          id: "m5",
          sender: "me",
          time: "17:55",
          text: "I've been working as a vet since last spring. How about you?",
          textTr: "Geçen bahardan beri veteriner olarak çalışıyorum. Ya sen?",
        },
        {
          id: "m6",
          sender: "them",
          time: "17:57",
          text: "I'm still teaching. We should catch up properly over coffee!",
          textTr:
            "Hâlâ öğretmenlik yapıyorum. Bir kahve içip uzun uzun konuşmalıyız!",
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
            title: "Restarting contact",
            titleTr: "Yeniden iletişim kurma",
          },
          {
            id: "g2",
            title: "Sharing your news",
            titleTr: "Haberlerini paylaşma",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "I was just thinking of you.",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "It's been ages!",
            groupIndex: 0,
          },
          {
            id: "p3",
            text: "Sorry I haven't been in touch.",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "I've just started a course.",
            groupIndex: 1,
          },
          {
            id: "p5",
            text: "I moved last year.",
            groupIndex: 1,
          },
          {
            id: "p6",
            text: "I've been working as a vet.",
            groupIndex: 1,
          },
        ],
        hint: "Kendi hayatındaki gelişmeleri anlatanlar ikinci gruba gider.",
      },
      tips: [
        {
          en: "Explain briefly why you are writing now.",
          tr: "Neden şimdi yazdığını kısaca açıkla.",
        },
        {
          en: "Use the present perfect for news: I've moved.",
          tr: "Haberler için present perfect kullan: I've moved.",
        },
        {
          en: "Ask about the other person's life, not only yours.",
          tr: "Yalnızca kendinden söz etme, karşındakinin hayatını da sor.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What does 'catch up' mean here?",
          options: [
            "run after someone",
            "share recent news",
            "finish late work",
          ],
          correctIndex: 1,
          hint: "İki arkadaşın uzun aradan sonra yaptığı şey.",
        },
        {
          id: "t1-q2",
          prompt: "Complete: I've been working here ___ last spring.",
          options: ["during", "for", "since"],
          correctIndex: 2,
          hint: "Başlangıç noktası belirtiliyor.",
        },
        {
          id: "t1-q3",
          prompt: "Which opening sounds the most natural?",
          options: [
            "You never write to me, do you?",
            "It's been ages! How are you?",
            "I am writing to inform you of my news.",
          ],
          correctIndex: 1,
          hint: "Samimi ve suçlamayan girişi seç.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "What have you been up to?",
          options: [
            "I'm going up to the office.",
            "I've been studying for my exams.",
            "I was up at six.",
          ],
          correctIndex: 1,
          hint: "Son zamanlarda yaptıkların soruluyor.",
        },
        {
          id: "t2-q2",
          prompt: "We should catch up over coffee!",
          options: [
            "Sorry, I don't catch coffee.",
            "Definitely! Are you free next week?",
            "Yes, I caught it on Monday.",
          ],
          correctIndex: 1,
          hint: "Buluşma için adım at.",
        },
        {
          id: "t2-q3",
          prompt: "I can't believe it's been five years.",
          options: [
            "I believe in you.",
            "I know, time flies!",
            "No, it's five o'clock.",
          ],
          correctIndex: 1,
          hint: "Zamanın hızla geçtiğini söyle.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["touch", "I'm", "sorry", "been", "I", "in", "haven't"],
          answer: ["I'm", "sorry", "I", "haven't", "been", "in", "touch"],
          hint: "Türkçesi: Haberleşemediğim için üzgünüm.",
        },
        {
          id: "t3-q2",
          words: ["our", "across", "came", "photos", "school", "old", "I"],
          answer: ["I", "came", "across", "our", "old", "school", "photos"],
          hint: "Türkçesi: Eski okul fotoğraflarımıza rastladım.",
        },
        {
          id: "t3-q3",
          words: ["up", "What", "have", "you", "been", "lately", "to"],
          answer: ["What", "have", "you", "been", "up", "to", "lately"],
          hint: "Türkçesi: Son zamanlarda neler yapıyorsun?",
        },
      ],
    },
  },
  {
    id: "b1-writing-reporting-an-internet-problem",
    level: "B1",
    title: "İnternet sorunu bildirmek",
    titleEn: "Reporting an internet problem",
    summary: "Learn how to describe a technical problem clearly.",
    summaryTr: "Teknik bir sorunu destek ekibine açıkça anlatmayı öğren.",
    glossary: {
      completely: "tamamen",
      connection: "bağlantı",
      devices: "cihaz",
      difference: "fark",
      drops: "kopmak",
      engineer: "teknisyen",
      restarting: "yeniden başlatmak",
      router: "modem",
      since: "-den beri",
      slow: "yavaş",
      useful: "faydalı",
    },
    model: {
      contactName: "FastNet Support",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "me",
          time: "10:11",
          text: "Hello. My internet connection has been very slow since Tuesday.",
          textTr: "Merhaba. İnternet bağlantım salı gününden beri çok yavaş.",
        },
        {
          id: "m2",
          sender: "them",
          time: "10:13",
          text: "I'm sorry to hear that. Have you tried restarting the router?",
          textTr:
            "Bunu duyduğuma üzüldüm. Modemi yeniden başlatmayı denediniz mi?",
        },
        {
          id: "m3",
          sender: "me",
          time: "10:15",
          text: "Yes, twice, but it didn't make any difference.",
          textTr: "Evet, iki kez ama hiçbir şey değişmedi.",
        },
        {
          id: "m4",
          sender: "them",
          time: "10:16",
          text: "Does the problem happen on all your devices?",
          textTr: "Sorun tüm cihazlarınızda oluyor mu?",
        },
        {
          id: "m5",
          sender: "me",
          time: "10:18",
          text: "It does. It's worse in the evening, when the connection drops completely.",
          textTr: "Oluyor. Akşamları daha kötü, bağlantı tamamen kopuyor.",
        },
        {
          id: "m6",
          sender: "them",
          time: "10:20",
          text: "Thank you, that's useful. We'll send an engineer tomorrow morning.",
          textTr:
            "Teşekkürler, bu faydalı. Yarın sabah bir teknisyen göndereceğiz.",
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
            title: "Describing the problem",
            titleTr: "Sorunu anlatma",
          },
          {
            id: "g2",
            title: "What you have tried",
            titleTr: "Denediklerin",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "The connection keeps dropping.",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "I restarted the router.",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "I tested another laptop.",
            groupIndex: 1,
          },
          {
            id: "p4",
            text: "I've checked the cables.",
            groupIndex: 1,
          },
          {
            id: "p5",
            text: "It's been slow since Tuesday.",
            groupIndex: 0,
          },
          {
            id: "p6",
            text: "It's worse in the evening.",
            groupIndex: 0,
          },
        ],
        hint: "Kullanıcının kendi yaptığı işlemler ikinci gruba gider.",
      },
      tips: [
        {
          en: "Say when the problem started.",
          tr: "Sorunun ne zaman başladığını yaz.",
        },
        {
          en: "List what you have already tried.",
          tr: "Şimdiye kadar denediklerini sırala.",
        },
        {
          en: "Give facts instead of only complaining.",
          tr: "Yalnızca şikâyet etme, somut bilgi ver.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "Complete: Have you tried ___ the router?",
          options: ["restarting", "restarted", "restart"],
          correctIndex: 0,
          hint: "Bir çözüm denemekten söz ederken try + -ing kullanılır.",
        },
        {
          id: "t1-q2",
          prompt: "What does 'the connection drops' mean?",
          options: [
            "it gets cheaper",
            "it becomes stronger",
            "it suddenly stops",
          ],
          correctIndex: 2,
          hint: "İnternetin aniden kesilmesi.",
        },
        {
          id: "t1-q3",
          prompt: "Which message helps the engineer most?",
          options: [
            "I think something is wrong.",
            "It stops every evening around eight.",
            "It never works, it's awful!",
          ],
          correctIndex: 1,
          hint: "Zamanı belirten bilgi işe yarar.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "Have you tried restarting it?",
          options: [
            "Yes, but it didn't help.",
            "No, it started on Tuesday.",
            "Yes, I'll be trying it on.",
          ],
          correctIndex: 0,
          hint: "Denediğini ve sonucunu yaz.",
        },
        {
          id: "t2-q2",
          prompt: "Does it happen on all your devices?",
          options: [
            "Yes, it happened to my friend.",
            "Yes, on my phone and laptop.",
            "No, I have two devices.",
          ],
          correctIndex: 1,
          hint: "Cihazlar soruluyor.",
        },
        {
          id: "t2-q3",
          prompt: "We'll send an engineer tomorrow.",
          options: [
            "Sorry, I'm not an engineer.",
            "Great, I'll be home all morning.",
            "Great, I sent him yesterday.",
          ],
          correctIndex: 1,
          hint: "Uygun olduğun zamanı bildir.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["connection", "keeps", "every", "The", "dropping", "evening"],
          answer: [
            "The",
            "connection",
            "keeps",
            "dropping",
            "every",
            "evening",
          ],
          hint: "Türkçesi: Bağlantı her akşam kopup duruyor.",
        },
        {
          id: "t3-q2",
          words: ["twice", "I've", "router", "restarted", "the", "already"],
          answer: ["I've", "already", "restarted", "the", "router", "twice"],
          hint: "Türkçesi: Modemi şimdiden iki kez yeniden başlattım.",
        },
        {
          id: "t3-q3",
          words: ["difference", "make", "It", "didn't", "any"],
          answer: ["It", "didn't", "make", "any", "difference"],
          hint: "Türkçesi: Hiçbir şey değişmedi.",
        },
      ],
    },
  },
  {
    id: "b1-writing-asking-a-teacher-for-a-reference",
    level: "B1",
    title: "Tavsiye mektubu istemek",
    titleEn: "Asking a teacher for a reference",
    summary: "Learn how to ask for a reference politely.",
    summaryTr: "Bir öğretmenden referans mektubunu nazikçe istemeyi öğren.",
    glossary: {
      applying: "başvurmak",
      deadline: "son tarih",
      description: "tanım",
      museum: "müze",
      opportunity: "fırsat",
      reference: "referans",
      rush: "acele",
      wondering: "merak etmek",
    },
    model: {
      contactName: "Ms Turner",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "me",
          time: "15:08",
          text: "Dear Ms Turner, I hope you are well. I'm applying for a summer job at a museum.",
          textTr:
            "Sayın Bayan Turner, umarım iyisinizdir. Bir müzede yaz işine başvuruyorum.",
        },
        {
          id: "m2",
          sender: "them",
          time: "15:10",
          text: "Hello, Baris! That sounds like a wonderful opportunity.",
          textTr: "Merhaba Barış! Harika bir fırsat gibi görünüyor.",
        },
        {
          id: "m3",
          sender: "me",
          time: "15:11",
          text: "I was wondering if you could write a short reference for me.",
          textTr:
            "Benim için kısa bir referans yazıp yazamayacağınızı merak ediyordum.",
        },
        {
          id: "m4",
          sender: "them",
          time: "15:13",
          text: "I'd be happy to. When do you need it by?",
          textTr: "Memnuniyetle. Ne zamana kadar gerekiyor?",
        },
        {
          id: "m5",
          sender: "me",
          time: "15:14",
          text: "The deadline is the 20th of May, so there is no rush.",
          textTr: "Son tarih 20 Mayıs, yani acelesi yok.",
        },
        {
          id: "m6",
          sender: "them",
          time: "15:16",
          text: "Fine. Could you send me the job description as well?",
          textTr: "Tamam. Bana iş tanımını da gönderebilir misin?",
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
            title: "Making a polite request",
            titleTr: "Kibarca rica etme",
          },
          {
            id: "g2",
            title: "Giving useful details",
            titleTr: "Faydalı ayrıntı verme",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "I was wondering if you could help.",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "The deadline is the 20th of May.",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "The job is at a museum.",
            groupIndex: 1,
          },
          {
            id: "p4",
            text: "It should be one page long.",
            groupIndex: 1,
          },
          {
            id: "p5",
            text: "Would it be possible to meet?",
            groupIndex: 0,
          },
          {
            id: "p6",
            text: "I'd be grateful for your help.",
            groupIndex: 0,
          },
        ],
        hint: "Rica cümleleri karşı tarafın yardımını ister.",
      },
      tips: [
        {
          en: "Say why you need the reference.",
          tr: "Referansa neden ihtiyaç duyduğunu yaz.",
        },
        {
          en: "Use I was wondering if to sound polite.",
          tr: "Kibar olmak için I was wondering if kullan.",
        },
        {
          en: "Give the deadline early enough.",
          tr: "Son tarihi yeterince erken bildir.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "Complete: I was wondering ___ you could help me.",
          options: ["that", "what", "if"],
          correctIndex: 2,
          hint: "Dolaylı bir rica kuruluyor.",
        },
        {
          id: "t1-q2",
          prompt: "What is a 'deadline'?",
          options: [
            "the first day of a job",
            "a line in a letter",
            "the last date for something",
          ],
          correctIndex: 2,
          hint: "Bu tarihten sonra başvuru kabul edilmez.",
        },
        {
          id: "t1-q3",
          prompt: "Which is the most polite?",
          options: [
            "Write one for me by Friday.",
            "Would it be possible to write one?",
            "I need you to write one.",
          ],
          correctIndex: 1,
          hint: "Soru biçimindeki dolaylı rica daha kibardır.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "When do you need it by?",
          options: [
            "By email or by post.",
            "For about two months.",
            "By the 20th of May.",
          ],
          correctIndex: 2,
          hint: "Son tarih soruluyor.",
        },
        {
          id: "t2-q2",
          prompt: "I'd be happy to help.",
          options: [
            "You're welcome, any time.",
            "I'm happy that you're happy.",
            "Thank you, I really appreciate it.",
          ],
          correctIndex: 2,
          hint: "İyiliğe teşekkür et.",
        },
        {
          id: "t2-q3",
          prompt: "Could you send me the job description?",
          options: [
            "Of course, I described him.",
            "Yes, it was a good job.",
            "Of course, I've attached it here.",
          ],
          correctIndex: 2,
          hint: "Belgeyi gönderdiğini söyle.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["I'm", "job", "applying", "summer", "for", "a"],
          answer: ["I'm", "applying", "for", "a", "summer", "job"],
          hint: "Türkçesi: Bir yaz işine başvuruyorum.",
        },
        {
          id: "t3-q2",
          words: ["do", "by", "you", "When", "it", "need"],
          answer: ["When", "do", "you", "need", "it", "by"],
          hint: "Türkçesi: Ne zamana kadar ihtiyacın var?",
        },
        {
          id: "t3-q3",
          words: ["help", "wondering", "I", "me", "if", "you", "could", "was"],
          answer: ["I", "was", "wondering", "if", "you", "could", "help", "me"],
          hint: "Türkçesi: Bana yardım edip edemeyeceğinizi merak ediyordum.",
        },
      ],
    },
  },
  {
    id: "b1-writing-reviewing-a-cafe-online",
    level: "B1",
    title: "Kahve dükkânı yorumu",
    titleEn: "Reviewing a cafe online",
    summary: "Learn how to write a balanced online review.",
    summaryTr: "Bir mekânı dengeli biçimde değerlendirmeyi öğren.",
    glossary: {
      cosy: "sıcak ve rahat",
      definitely: "kesinlikle",
      delicious: "lezzetli",
      homemade: "ev yapımı",
      however: "ancak",
      improve: "geliştirmek",
      noisy: "gürültülü",
      quite: "oldukça",
      review: "değerlendirme",
      staff: "çalışanlar",
      welcome: "hoş karşılanan",
    },
    model: {
      contactName: "Local Guide",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "14:12",
          text: "Thanks for joining Local Guide! Which place would you like to review?",
          textTr:
            "Local Guide'a katıldığınız için teşekkürler! Hangi mekânı değerlendirmek istersiniz?",
        },
        {
          id: "m2",
          sender: "me",
          time: "14:14",
          text: "The Corner Bean. It's a cosy cafe which opened near my office last month.",
          textTr:
            "The Corner Bean. Geçen ay ofisimin yakınında açılan sıcak bir kafe.",
        },
        {
          id: "m3",
          sender: "them",
          time: "14:16",
          text: "What did you enjoy most?",
          textTr: "En çok neyi beğendiniz?",
        },
        {
          id: "m4",
          sender: "me",
          time: "14:17",
          text: "The homemade cakes were delicious, and the staff made us feel welcome.",
          textTr:
            "Ev yapımı pastalar lezzetliydi ve çalışanlar bizi sıcak karşıladı.",
        },
        {
          id: "m5",
          sender: "them",
          time: "14:18",
          text: "Was there anything they could improve?",
          textTr: "Geliştirebilecekleri bir şey var mıydı?",
        },
        {
          id: "m6",
          sender: "me",
          time: "14:19",
          text: "It gets quite noisy at lunchtime. However, I'd definitely go back.",
          textTr:
            "Öğle vakti epey gürültülü oluyor. Yine de kesinlikle tekrar giderim.",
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
            title: "Praising",
            titleTr: "Övme",
          },
          {
            id: "g2",
            title: "Criticising fairly",
            titleTr: "Adil biçimde eleştirme",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "It could be a little cleaner.",
            groupIndex: 1,
          },
          {
            id: "p2",
            text: "The portions were rather small.",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "It gets quite noisy.",
            groupIndex: 1,
          },
          {
            id: "p4",
            text: "It has a cosy atmosphere.",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "I'd definitely go back.",
            groupIndex: 0,
          },
          {
            id: "p6",
            text: "The staff were welcoming.",
            groupIndex: 0,
          },
        ],
        hint: "Quite, rather ve could eleştiriyi yumuşatır.",
      },
      tips: [
        {
          en: "Mention both strengths and weaknesses.",
          tr: "Hem güçlü hem zayıf yönleri belirt.",
        },
        {
          en: "Use However to introduce a contrast.",
          tr: "Karşıtlık belirtmek için However kullan.",
        },
        {
          en: "Say whether you recommend the place.",
          tr: "Mekânı önerip önermediğini yaz.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "Complete: a cafe ___ opened last month",
          options: ["where it", "which", "who"],
          correctIndex: 1,
          hint: "Kafe bir kişi değildir.",
        },
        {
          id: "t1-q2",
          prompt: "What does 'cosy' mean?",
          options: [
            "large and modern",
            "cheap but dirty",
            "warm and comfortable",
          ],
          correctIndex: 2,
          hint: "Olumlu bir mekân sıfatıdır.",
        },
        {
          id: "t1-q3",
          prompt: "Which criticism is the fairest?",
          options: [
            "The owner must be crazy.",
            "The portions were rather small.",
            "Nobody should ever eat there.",
          ],
          correctIndex: 1,
          hint: "Belirli bir konuyu nazikçe anlatmalı.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "What did you enjoy most?",
          options: [
            "The homemade cakes.",
            "I enjoyed myself last year.",
            "Most people, I think.",
          ],
          correctIndex: 0,
          hint: "Beğendiğin şeyi belirt.",
        },
        {
          id: "t2-q2",
          prompt: "Could they improve anything?",
          options: [
            "Yes, I improved a lot.",
            "Yes, it's a bit noisy.",
            "No, it's too crowded.",
          ],
          correctIndex: 1,
          hint: "Kendisiyle çelişmeyen eleştiriyi seç.",
        },
        {
          id: "t2-q3",
          prompt: "Would you recommend it?",
          options: [
            "Yes, I was recommended by him.",
            "Definitely, especially the cakes.",
            "No, I'd go there every day.",
          ],
          correctIndex: 1,
          hint: "Önerini nedeniyle yaz.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["made", "us", "The", "staff", "welcome", "feel"],
          answer: ["The", "staff", "made", "us", "feel", "welcome"],
          hint: "Türkçesi: Çalışanlar bizi sıcak karşıladı.",
        },
        {
          id: "t3-q2",
          words: ["go", "would", "I", "definitely", "back", "again"],
          answer: ["I", "would", "definitely", "go", "back", "again"],
          hint: "Türkçesi: Kesinlikle tekrar giderdim.",
        },
        {
          id: "t3-q3",
          words: ["lunchtime", "quite", "It", "noisy", "at", "gets"],
          answer: ["It", "gets", "quite", "noisy", "at", "lunchtime"],
          hint: "Türkçesi: Öğle vakti epey gürültülü oluyor.",
        },
      ],
    },
  },
  {
    id: "b1-writing-disagreeing-in-a-friendly-way",
    level: "B1",
    title: "Fikir ayrılığını yazmak",
    titleEn: "Disagreeing in a friendly way",
    summary: "Learn how to disagree with a friend politely.",
    summaryTr: "Bir arkadaşının fikrine saygılı biçimde karşı çıkmayı öğren.",
    glossary: {
      agree: "aynı fikirde olmak",
      centre: "merkez",
      enough: "yeterli",
      fair: "adil",
      fewer: "az",
      frequent: "sık",
      however: "ancak",
      instead: "yerine",
      none: "hiçbiri",
      point: "nokta, görüş",
      simple: "basit",
    },
    model: {
      contactName: "Marcus",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "16:03",
          text: "I think everyone should stop using cars in the city.",
          textTr: "Bence herkes şehirde araba kullanmayı bırakmalı.",
        },
        {
          id: "m2",
          sender: "me",
          time: "16:04",
          text: "I see your point, but it isn't that simple for everyone.",
          textTr:
            "Ne demek istediğini anlıyorum ama herkes için o kadar basit değil.",
        },
        {
          id: "m3",
          sender: "them",
          time: "16:06",
          text: "Why not? The buses are cheap and frequent.",
          textTr: "Neden olmasın? Otobüsler ucuz ve sık.",
        },
        {
          id: "m4",
          sender: "me",
          time: "16:07",
          text: "That's true in the centre. However, my grandmother can't walk to a bus stop.",
          textTr:
            "Merkezde bu doğru. Ancak büyükannem durağa kadar yürüyemiyor.",
        },
        {
          id: "m5",
          sender: "them",
          time: "16:09",
          text: "Fair enough. I hadn't thought about older people.",
          textTr: "Haklısın. Yaşlıları düşünmemiştim.",
        },
        {
          id: "m6",
          sender: "me",
          time: "16:11",
          text: "Maybe we could agree on fewer cars instead of none.",
          textTr:
            "Belki hiç araba olmaması yerine daha az araba konusunda anlaşabiliriz.",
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
            title: "Partly agreeing",
            titleTr: "Kısmen katılma",
          },
          {
            id: "g2",
            title: "Disagreeing politely",
            titleTr: "Kibarca karşı çıkma",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "That's true, up to a point.",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "I'm afraid I don't think so.",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "I'm not sure I agree.",
            groupIndex: 1,
          },
          {
            id: "p4",
            text: "Fair enough.",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "I see it differently.",
            groupIndex: 1,
          },
          {
            id: "p6",
            text: "I see your point.",
            groupIndex: 0,
          },
        ],
        hint: "Karşı çıkanlarda not, don't veya differently gibi sözcükler bulunur.",
      },
      tips: [
        {
          en: "Show that you understand the other opinion first.",
          tr: "Önce karşı görüşü anladığını göster.",
        },
        {
          en: "Give an example, not only an opinion.",
          tr: "Yalnızca görüş değil, örnek de ver.",
        },
        {
          en: "Look for something you can both accept.",
          tr: "İkinizin de kabul edebileceği bir nokta ara.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What does 'I see your point' mean?",
          options: [
            "I understand your opinion.",
            "I'm looking at you.",
            "You're pointing at me.",
          ],
          correctIndex: 0,
          hint: "Görüşü anlamakla ilgili bir kalıp.",
        },
        {
          id: "t1-q2",
          prompt: "Which reply is polite?",
          options: [
            "You're always wrong.",
            "I'm not sure I agree with that.",
            "That's a stupid idea.",
          ],
          correctIndex: 1,
          hint: "Kişiyi değil fikri konuşmalı.",
        },
        {
          id: "t1-q3",
          prompt: "Complete: That's true. ___, not everyone can walk.",
          options: ["However", "Because", "So"],
          correctIndex: 0,
          hint: "Karşıt bir fikir geliyor.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "Everyone should stop driving.",
          options: [
            "I see your point, but some people need cars.",
            "You should drive me home.",
            "I stopped at the lights.",
          ],
          correctIndex: 0,
          hint: "Önce anladığını göster, sonra karşı çık.",
        },
        {
          id: "t2-q2",
          prompt: "I hadn't thought about older people.",
          options: [
            "It's easy to forget, isn't it?",
            "You're quite old yourself.",
            "I think they're at home.",
          ],
          correctIndex: 0,
          hint: "Karşındakini utandırmayan cevabı seç.",
        },
        {
          id: "t2-q3",
          prompt: "Shall we agree on fewer cars?",
          options: [
            "No, fewer is a car.",
            "Yes, I have a car.",
            "Yes, that sounds fair.",
          ],
          correctIndex: 2,
          hint: "Uzlaşmayı kabul et.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["with", "not", "sure", "I'm", "you", "I", "agree"],
          answer: ["I'm", "not", "sure", "I", "agree", "with", "you"],
          hint: "Türkçesi: Sana katıldığımdan emin değilim.",
        },
        {
          id: "t3-q2",
          words: ["everyone", "It", "that", "isn't", "simple", "for"],
          answer: ["It", "isn't", "that", "simple", "for", "everyone"],
          hint: "Türkçesi: Herkes için o kadar basit değil.",
        },
        {
          id: "t3-q3",
          words: ["hadn't", "before", "thought", "that", "I", "about"],
          answer: ["I", "hadn't", "thought", "about", "that", "before"],
          hint: "Türkçesi: Bunu daha önce düşünmemiştim.",
        },
      ],
    },
  },
  {
    id: "b1-writing-applying-to-volunteer",
    level: "B1",
    title: "Gönüllü çalışma başvurusu",
    titleEn: "Applying to volunteer",
    summary: "Learn how to apply for volunteer work.",
    summaryTr: "Hayvan barınağında gönüllü olmak için yazmayı öğren.",
    glossary: {
      calm: "sakin",
      experience: "deneyim",
      neighbour: "komşu",
      nervous: "gergin",
      perfect: "mükemmel",
      shelter: "barınak",
      training: "eğitim",
      useful: "faydalı",
      volunteer: "gönüllü olmak",
    },
    model: {
      contactName: "Green Paws Shelter",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "me",
          time: "10:30",
          text: "Hello. I'd like to volunteer at your animal shelter at weekends.",
          textTr:
            "Merhaba. Hafta sonları hayvan barınağınızda gönüllü olmak istiyorum.",
        },
        {
          id: "m2",
          sender: "them",
          time: "10:31",
          text: "That's great! Do you have any experience with animals?",
          textTr: "Harika! Hayvanlarla ilgili deneyiminiz var mı?",
        },
        {
          id: "m3",
          sender: "me",
          time: "10:32",
          text: "Yes, I've looked after my cat Rocky for four years, and I used to walk a neighbour's dog.",
          textTr:
            "Evet, kedim Rocky'ye dört yıldır bakıyorum, eskiden komşunun köpeğini de gezdirirdim.",
        },
        {
          id: "m4",
          sender: "them",
          time: "10:33",
          text: "Why do you want to work with us?",
          textTr: "Neden bizimle çalışmak istiyorsunuz?",
        },
        {
          id: "m5",
          sender: "me",
          time: "10:34",
          text: "I'd like to do something useful, and I'm good at staying calm with nervous animals.",
          textTr:
            "Faydalı bir şey yapmak istiyorum ve gergin hayvanların yanında sakin kalabilirim.",
        },
        {
          id: "m6",
          sender: "them",
          time: "10:36",
          text: "Perfect. Please come to our training day on Sunday.",
          textTr: "Mükemmel. Lütfen pazar günkü eğitim günümüze gelin.",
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
            title: "Experience",
            titleTr: "Deneyim",
          },
          {
            id: "g2",
            title: "Personal qualities",
            titleTr: "Kişisel özellikler",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "I stay calm under pressure.",
            groupIndex: 1,
          },
          {
            id: "p2",
            text: "I've looked after a cat.",
            groupIndex: 0,
          },
          {
            id: "p3",
            text: "I'm reliable.",
            groupIndex: 1,
          },
          {
            id: "p4",
            text: "I'm patient.",
            groupIndex: 1,
          },
          {
            id: "p5",
            text: "I used to walk a dog.",
            groupIndex: 0,
          },
          {
            id: "p6",
            text: "I've worked on a farm.",
            groupIndex: 0,
          },
        ],
        hint: "Özellikler nasıl biri olduğunu, deneyim ne yaptığını anlatır.",
      },
      tips: [
        {
          en: "Say when you are available.",
          tr: "Ne zaman uygun olduğunu yaz.",
        },
        {
          en: "Prove your qualities with real examples.",
          tr: "Özelliklerini gerçek örneklerle göster.",
        },
        {
          en: "Explain why this place interests you.",
          tr: "Buranın neden ilgini çektiğini açıkla.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "Complete: I ___ walk a neighbour's dog.",
          options: ["used to", "use to", "am used"],
          correctIndex: 0,
          hint: "Geçmişteki bir alışkanlık anlatılıyor.",
        },
        {
          id: "t1-q2",
          prompt: "What does 'look after' mean?",
          options: ["take care of", "look similar to", "search for"],
          correctIndex: 0,
          hint: "Bir hayvana veya çocuğa yapılır.",
        },
        {
          id: "t1-q3",
          prompt: "Which sentence proves a quality?",
          options: [
            "I like all animals in the world.",
            "I calmed a frightened dog last week.",
            "I am a very, very good person.",
          ],
          correctIndex: 1,
          hint: "Gerçek bir örnek içermeli.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "Do you have any experience?",
          options: [
            "No, but I've done it for years.",
            "Yes, I've cared for cats.",
            "Yes, it's an expensive cat.",
          ],
          correctIndex: 1,
          hint: "Deneyimini tutarlı biçimde yaz.",
        },
        {
          id: "t2-q2",
          prompt: "Why do you want to volunteer?",
          options: [
            "Because on Sundays.",
            "I'd like to help animals.",
            "I volunteered you.",
          ],
          correctIndex: 1,
          hint: "Neden soruluyor.",
        },
        {
          id: "t2-q3",
          prompt: "When are you available?",
          options: [
            "Every weekend, from ten o'clock.",
            "It's available in blue.",
            "In the shelter, I think.",
          ],
          correctIndex: 0,
          hint: "Zaman soruluyor.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["volunteer", "I'd", "to", "at", "like", "weekends"],
          answer: ["I'd", "like", "to", "volunteer", "at", "weekends"],
          hint: "Türkçesi: Hafta sonları gönüllü olmak istiyorum.",
        },
        {
          id: "t3-q2",
          words: ["used", "a", "I", "walk", "neighbour's", "to", "dog"],
          answer: ["I", "used", "to", "walk", "a", "neighbour's", "dog"],
          hint: "Türkçesi: Eskiden bir komşunun köpeğini gezdirirdim.",
        },
        {
          id: "t3-q3",
          words: ["at", "staying", "I'm", "calm", "good"],
          answer: ["I'm", "good", "at", "staying", "calm"],
          hint: "Türkçesi: Sakin kalmakta iyiyim.",
        },
      ],
    },
  },
  {
    id: "b1-writing-a-complaint-to-a-neighbour",
    level: "B1",
    title: "Gürültü şikâyeti",
    titleEn: "A complaint to a neighbour",
    summary: "Learn how to complain to a neighbour without being rude.",
    summaryTr: "Gürültü yapan komşuna kırmadan yazmayı öğren.",
    glossary: {
      downstairs: "alt kat",
      hear: "duymak",
      knock: "kapıyı çalmak",
      loud: "yüksek sesli",
      mind: "sakınca görmek",
      quite: "oldukça",
      realise: "fark etmek",
      worries: "endişe",
    },
    model: {
      contactName: "Upstairs Neighbour",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "me",
          time: "12:27",
          text: "Hi, it's Sinem from downstairs. I hope you don't mind me writing.",
          textTr:
            "Selam, ben alt kattan Sinem. Umarım yazmamın sakıncası yoktur.",
        },
        {
          id: "m2",
          sender: "them",
          time: "12:28",
          text: "Not at all! Is everything OK?",
          textTr: "Hiç yok! Her şey yolunda mı?",
        },
        {
          id: "m3",
          sender: "me",
          time: "12:29",
          text: "The music was quite loud last night, and I had to get up at five for work.",
          textTr:
            "Dün gece müzik epey yüksekti ve iş için beşte kalkmam gerekiyordu.",
        },
        {
          id: "m4",
          sender: "them",
          time: "12:30",
          text: "Oh no, I'm so sorry! I didn't realise you could hear it.",
          textTr: "Olamaz, çok özür dilerim! Duyabildiğini fark etmemiştim.",
        },
        {
          id: "m5",
          sender: "me",
          time: "12:31",
          text: "No worries. Would you mind turning it down after eleven?",
          textTr: "Sorun değil. On birden sonra sesini kısar mısın?",
        },
        {
          id: "m6",
          sender: "them",
          time: "12:33",
          text: "Of course. Next time, just knock on my door!",
          textTr: "Tabii. Bir dahaki sefere kapımı çalman yeterli!",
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
            title: "Softening a complaint",
            titleTr: "Şikâyeti yumuşatma",
          },
          {
            id: "g2",
            title: "Asking for a change",
            titleTr: "Değişiklik isteme",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "It was a little loud.",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "Would you mind turning it down?",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "I hope you don't mind me writing.",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "I'm sure you didn't realise.",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "Could you keep it quieter?",
            groupIndex: 1,
          },
          {
            id: "p6",
            text: "Please close the door gently.",
            groupIndex: 1,
          },
        ],
        hint: "Değişiklik isteyenler karşıdan bir eylem bekler.",
      },
      tips: [
        {
          en: "Assume the other person didn't mean it.",
          tr: "Karşındakinin bunu bilerek yapmadığını varsay.",
        },
        {
          en: "Explain how the problem affected you.",
          tr: "Sorunun seni nasıl etkilediğini açıkla.",
        },
        {
          en: "Use Would you mind + -ing for a request.",
          tr: "Rica için Would you mind + -ing kullan.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "Complete: Would you mind ___ it down?",
          options: ["to turn", "turning", "turn"],
          correctIndex: 1,
          hint: "Mind fiilinden sonra -ing gelir.",
        },
        {
          id: "t1-q2",
          prompt: "'I didn't realise' means...",
          options: ["I didn't know.", "I didn't care.", "I didn't agree."],
          correctIndex: 0,
          hint: "Farkında olmamakla ilgilidir.",
        },
        {
          id: "t1-q3",
          prompt: "Which opening is best?",
          options: [
            "You are the worst neighbour.",
            "I hope you don't mind me writing.",
            "I've already called the police.",
          ],
          correctIndex: 1,
          hint: "Yumuşak bir giriş ara.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "Is everything OK?",
          options: [
            "OK is fine, thanks.",
            "Yes, everything is a word.",
            "Actually, it's a bit loud tonight.",
          ],
          correctIndex: 2,
          hint: "Sorunu nazikçe belirt.",
        },
        {
          id: "t2-q2",
          prompt: "I'm so sorry about the noise!",
          options: [
            "That's OK, thanks for understanding.",
            "I'm not your neighbour.",
            "You should be sorrier.",
          ],
          correctIndex: 0,
          hint: "Özrü kabul et.",
        },
        {
          id: "t2-q3",
          prompt: "Would you mind turning it down?",
          options: [
            "Yes, I'd love it louder.",
            "No, I turned left.",
            "Not at all, sorry!",
          ],
          correctIndex: 2,
          hint: "Kabul ederken not at all kullanılır.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["me", "you", "don't", "writing", "I", "hope", "mind"],
          answer: ["I", "hope", "you", "don't", "mind", "me", "writing"],
          hint: "Türkçesi: Umarım yazmamın sakıncası yoktur.",
        },
        {
          id: "t3-q2",
          words: ["could", "it", "realise", "hear", "I", "didn't", "you"],
          answer: ["I", "didn't", "realise", "you", "could", "hear", "it"],
          hint: "Türkçesi: Duyabildiğini fark etmemiştim.",
        },
        {
          id: "t3-q3",
          words: ["quite", "night", "last", "loud", "was", "The", "music"],
          answer: ["The", "music", "was", "quite", "loud", "last", "night"],
          hint: "Türkçesi: Dün gece müzik epey yüksekti.",
        },
      ],
    },
  },
  {
    id: "b1-writing-suggesting-a-trip",
    level: "B1",
    title: "Gezi planı önermek",
    titleEn: "Suggesting a trip",
    summary: "Learn how to suggest a trip and persuade a group.",
    summaryTr: "Grup için bir gezi önerip avantajlarını yazmayı öğren.",
    glossary: {
      cave: "mağara",
      convinced: "ikna etmek",
      cost: "masraf",
      expensive: "pahalı",
      hike: "doğa yürüyüşü yapmak",
      save: "tasarruf etmek",
      share: "paylaşmak",
      spending: "geçirmek",
      valleys: "vadi",
      vote: "oylamak",
    },
    model: {
      contactName: "Travel Buddies",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "me",
          time: "08:04",
          text: "Hi, everyone! How about spending the long weekend in Cappadocia?",
          textTr:
            "Herkese selam! Uzun hafta sonunu Kapadokya'da geçirmeye ne dersiniz?",
        },
        {
          id: "m2",
          sender: "them",
          time: "08:05",
          text: "It looks beautiful, but isn't it expensive?",
          textTr: "Çok güzel görünüyor ama pahalı değil mi?",
        },
        {
          id: "m3",
          sender: "me",
          time: "08:06",
          text: "Not if we share a car. We'd save about half the cost.",
          textTr:
            "Arabayı paylaşırsak değil. Masrafın yaklaşık yarısından tasarruf ederiz.",
        },
        {
          id: "m4",
          sender: "them",
          time: "08:08",
          text: "What would we do there for three days?",
          textTr: "Üç gün orada ne yapacağız?",
        },
        {
          id: "m5",
          sender: "me",
          time: "08:10",
          text: "We could hike in the valleys and stay in a cave hotel.",
          textTr: "Vadilerde yürüyüş yapabilir, mağara otelde kalabiliriz.",
        },
        {
          id: "m6",
          sender: "them",
          time: "08:11",
          text: "OK, you've convinced me! Let's vote tonight.",
          textTr: "Tamam, beni ikna ettin! Bu akşam oylayalım.",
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
            title: "Making suggestions",
            titleTr: "Öneride bulunma",
          },
          {
            id: "g2",
            title: "Raising problems",
            titleTr: "Sorunları dile getirme",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "How about going by car?",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "Isn't it expensive?",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "Why don't we vote tonight?",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "It might be too far.",
            groupIndex: 1,
          },
          {
            id: "p5",
            text: "We could stay in a cave hotel.",
            groupIndex: 0,
          },
          {
            id: "p6",
            text: "I'm worried about the weather.",
            groupIndex: 1,
          },
        ],
        hint: "Endişe bildirenler sorun grubuna gider.",
      },
      tips: [
        {
          en: "Use How about + -ing to suggest something.",
          tr: "Öneri için How about + -ing kullan.",
        },
        {
          en: "Answer people's worries with facts.",
          tr: "İnsanların endişelerini bilgiyle cevapla.",
        },
        {
          en: "Give two or three activity ideas.",
          tr: "İki veya üç etkinlik fikri ver.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "Complete: How about ___ by car?",
          options: ["going", "go", "to go"],
          correctIndex: 0,
          hint: "How about'tan sonra -ing gelir.",
        },
        {
          id: "t1-q2",
          prompt: "What does 'convince' mean?",
          options: [
            "make someone angry",
            "make someone agree",
            "invite someone",
          ],
          correctIndex: 1,
          hint: "İkna etmekle ilgilidir.",
        },
        {
          id: "t1-q3",
          prompt: "Complete: If we share a car, we ___ money.",
          options: ["will save", "saved", "saving"],
          correctIndex: 0,
          hint: "Gerçek bir koşulun sonucu anlatılıyor.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "Isn't it expensive?",
          options: [
            "No, I'm not expensive.",
            "Not if we share the costs.",
            "Yes, it's very cheap.",
          ],
          correctIndex: 1,
          hint: "Endişeyi bilgiyle gider.",
        },
        {
          id: "t2-q2",
          prompt: "What would we do there?",
          options: [
            "We did it last time.",
            "We would, thank you.",
            "We could go hiking.",
          ],
          correctIndex: 2,
          hint: "Etkinlik öner.",
        },
        {
          id: "t2-q3",
          prompt: "Let's vote tonight.",
          options: [
            "Night is too dark.",
            "Good idea, I'll make a list.",
            "Good, I voted for the president.",
          ],
          correctIndex: 1,
          hint: "Öneriyi destekle.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["weekend", "spending", "How", "the", "there", "about"],
          answer: ["How", "about", "spending", "the", "weekend", "there"],
          hint: "Türkçesi: Hafta sonunu orada geçirmeye ne dersin?",
        },
        {
          id: "t3-q2",
          words: ["We", "cave", "a", "hotel", "stay", "could", "in"],
          answer: ["We", "could", "stay", "in", "a", "cave", "hotel"],
          hint: "Türkçesi: Mağara otelde kalabiliriz.",
        },
        {
          id: "t3-q3",
          words: ["for", "be", "us", "might", "It", "far", "too"],
          answer: ["It", "might", "be", "too", "far", "for", "us"],
          hint: "Türkçesi: Bizim için fazla uzak olabilir.",
        },
      ],
    },
  },
  {
    id: "b1-writing-telling-a-funny-story",
    level: "B1",
    title: "Bir hikâye anlatmak",
    titleEn: "Telling a funny story",
    summary: "Learn how to tell a funny story in messages.",
    summaryTr:
      "Başından geçen komik bir olayı merak uyandırarak yazmayı öğren.",
    glossary: {
      believe: "inanmak",
      catch: "yakalamak",
      grabbed: "kapmak",
      happened: "olmak",
      hurry: "acele",
      laughing: "gülmek",
      slippers: "terlik",
      still: "hâlâ",
    },
    model: {
      contactName: "Pelin",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "me",
          time: "13:19",
          text: "You won't believe what happened to me this morning!",
          textTr: "Bu sabah başıma ne geldiğine inanamayacaksın!",
        },
        {
          id: "m2",
          sender: "them",
          time: "13:20",
          text: "Tell me! What happened?",
          textTr: "Anlat! Ne oldu?",
        },
        {
          id: "m3",
          sender: "me",
          time: "13:21",
          text: "I was in a hurry, so I grabbed my bag and ran for the bus.",
          textTr: "Acelem vardı, çantamı kapıp otobüse koştum.",
        },
        {
          id: "m4",
          sender: "them",
          time: "13:22",
          text: "And did you catch it?",
          textTr: "Peki yetiştin mi?",
        },
        {
          id: "m5",
          sender: "me",
          time: "13:24",
          text: "Yes, but then everyone started laughing. I was still wearing my slippers!",
          textTr:
            "Evet ama sonra herkes gülmeye başladı. Ayağımda hâlâ terliklerim vardı!",
        },
        {
          id: "m6",
          sender: "them",
          time: "13:25",
          text: "Oh no! What did you do in the end?",
          textTr: "Olamaz! Sonunda ne yaptın?",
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
            title: "Setting the scene",
            titleTr: "Ortamı kurma",
          },
          {
            id: "g2",
            title: "The surprise",
            titleTr: "Sürpriz an",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "Suddenly, everyone laughed.",
            groupIndex: 1,
          },
          {
            id: "p2",
            text: "I was in a hurry.",
            groupIndex: 0,
          },
          {
            id: "p3",
            text: "I was waiting for the bus.",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "All of a sudden, the lights went out.",
            groupIndex: 1,
          },
          {
            id: "p5",
            text: "Then I saw my slippers!",
            groupIndex: 1,
          },
          {
            id: "p6",
            text: "It was raining heavily.",
            groupIndex: 0,
          },
        ],
        hint: "Suddenly ve then beklenmedik ana götürür.",
      },
      tips: [
        {
          en: "Start with a line that makes people curious.",
          tr: "İnsanları meraklandıran bir cümleyle başla.",
        },
        {
          en: "Use the past continuous for the background.",
          tr: "Arka plan için past continuous kullan.",
        },
        {
          en: "Keep the surprise until the end.",
          tr: "Sürprizi sona sakla.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "Which opening makes people curious?",
          options: [
            "You won't believe what happened!",
            "Here is some information.",
            "I went to work today.",
          ],
          correctIndex: 0,
          hint: "Merak uyandıran cümleyi seç.",
        },
        {
          id: "t1-q2",
          prompt: "What does 'in a hurry' mean?",
          options: [
            "waiting for a friend",
            "feeling very angry",
            "needing to be quick",
          ],
          correctIndex: 2,
          hint: "Acele etmekle ilgilidir.",
        },
        {
          id: "t1-q3",
          prompt: "Complete: I ___ for the bus when I noticed it.",
          options: ["waited been", "am waiting", "was waiting"],
          correctIndex: 2,
          hint: "Süren bir geçmiş eylem gerekiyor.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "You won't believe what happened!",
          options: [
            "Go on, tell me!",
            "It won't happen again.",
            "I believe in ghosts.",
          ],
          correctIndex: 0,
          hint: "Merakını göster.",
        },
        {
          id: "t2-q2",
          prompt: "I was still wearing my slippers!",
          options: [
            "They cost ten pounds.",
            "Oh no, how embarrassing!",
            "I'm wearing a coat too.",
          ],
          correctIndex: 1,
          hint: "Olaya tepki ver.",
        },
        {
          id: "t2-q3",
          prompt: "What did you do in the end?",
          options: [
            "I went home and changed.",
            "The end was near.",
            "I'm doing it now.",
          ],
          correctIndex: 0,
          hint: "Hikâyenin sonunu yaz.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["won't", "You", "happened", "today", "believe", "what"],
          answer: ["You", "won't", "believe", "what", "happened", "today"],
          hint: "Türkçesi: Bugün ne olduğuna inanamayacaksın.",
        },
        {
          id: "t3-q2",
          words: ["slippers", "my", "still", "was", "I", "wearing"],
          answer: ["I", "was", "still", "wearing", "my", "slippers"],
          hint: "Türkçesi: Ayağımda hâlâ terliklerim vardı.",
        },
        {
          id: "t3-q3",
          words: ["laughing", "started", "Suddenly", "me", "at", "everyone"],
          answer: ["Suddenly", "everyone", "started", "laughing", "at", "me"],
          hint: "Türkçesi: Birden herkes bana gülmeye başladı.",
        },
      ],
    },
  },
  {
    id: "b1-writing-asking-for-a-refund",
    level: "B1",
    title: "Geri ödeme talebi",
    titleEn: "Asking for a refund",
    summary: "Learn how to ask for a refund in writing.",
    summaryTr: "İptal edilen bir etkinlik için para iadesi istemeyi öğren.",
    glossary: {
      already: "şimdiden",
      cancelled: "iptal etmek",
      certainly: "elbette",
      check: "kontrol etmek",
      inconvenience: "rahatsızlık",
      received: "almak",
      refund: "para iadesi",
      refunds: "para iadesi",
      tickets: "bilet",
      usually: "genellikle",
      yet: "henüz",
    },
    model: {
      contactName: "Concert Tickets Online",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "me",
          time: "14:50",
          text: "Hello. I bought two tickets for the jazz concert, but it was cancelled.",
          textTr:
            "Merhaba. Caz konseri için iki bilet almıştım ama konser iptal edildi.",
        },
        {
          id: "m2",
          sender: "them",
          time: "14:51",
          text: "Hello. We're sorry for the inconvenience. When did you buy them?",
          textTr:
            "Merhaba. Verdiğimiz rahatsızlık için özür dileriz. Biletleri ne zaman aldınız?",
        },
        {
          id: "m3",
          sender: "me",
          time: "14:53",
          text: "On the 2nd of April. I haven't received a refund yet.",
          textTr: "2 Nisan'da. Henüz para iadesi almadım.",
        },
        {
          id: "m4",
          sender: "them",
          time: "14:54",
          text: "Refunds usually take up to ten days.",
          textTr: "İadeler genellikle on güne kadar sürüyor.",
        },
        {
          id: "m5",
          sender: "me",
          time: "14:55",
          text: "I understand, but it has already been three weeks. Could you look into it?",
          textTr:
            "Anlıyorum ama şimdiden üç hafta oldu. Konuyu inceleyebilir misiniz?",
        },
        {
          id: "m6",
          sender: "them",
          time: "14:56",
          text: "Certainly. I'll check it now and email you today.",
          textTr:
            "Elbette. Şimdi kontrol edip bugün size e-posta göndereceğim.",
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
            title: "The facts",
            titleTr: "Olgular",
          },
          {
            id: "g2",
            title: "The request",
            titleTr: "Talep",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "I paid on the 2nd of April.",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "I'd like a full refund.",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "I bought two tickets.",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "Could you look into it?",
            groupIndex: 1,
          },
          {
            id: "p5",
            text: "Please confirm the date.",
            groupIndex: 1,
          },
          {
            id: "p6",
            text: "The concert was cancelled.",
            groupIndex: 0,
          },
        ],
        hint: "Talepler şirketten bir şey yapmasını ister.",
      },
      tips: [
        {
          en: "Give dates and numbers to support your request.",
          tr: "Talebini desteklemek için tarih ve sayı ver.",
        },
        {
          en: "Stay calm even if you are annoyed.",
          tr: "Kızgın olsan bile sakin kal.",
        },
        {
          en: "Ask for one clear action.",
          tr: "Net bir eylem iste.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What is a 'refund'?",
          options: [
            "money returned to you",
            "a cheaper price",
            "a second ticket",
          ],
          correctIndex: 0,
          hint: "Ödediğin paranın geri verilmesi.",
        },
        {
          id: "t1-q2",
          prompt: "Complete: I haven't received it ___ .",
          options: ["yet", "since", "already"],
          correctIndex: 0,
          hint: "Olumsuz cümlenin sonunda kullanılır.",
        },
        {
          id: "t1-q3",
          prompt: "'Look into it' means...",
          options: ["look inside a box", "read it aloud", "investigate it"],
          correctIndex: 2,
          hint: "Bir sorunu incelemek anlamındadır.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "When did you buy them?",
          options: [
            "On the 2nd of April.",
            "From your website.",
            "For two people.",
          ],
          correctIndex: 0,
          hint: "Tarih soruluyor.",
        },
        {
          id: "t2-q2",
          prompt: "Refunds take up to ten days.",
          options: [
            "I see, it's up there.",
            "I see, but it's been three weeks.",
            "Ten days is a number.",
          ],
          correctIndex: 1,
          hint: "Durumu nazikçe hatırlat.",
        },
        {
          id: "t2-q3",
          prompt: "I'll email you today.",
          options: [
            "Thank you, I emailed you a cat.",
            "Thank you, I look forward to it.",
            "Yes, today is Monday.",
          ],
          correctIndex: 1,
          hint: "Beklediğini belirt.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["cancelled", "concert", "The", "last", "was", "week"],
          answer: ["The", "concert", "was", "cancelled", "last", "week"],
          hint: "Türkçesi: Konser geçen hafta iptal edildi.",
        },
        {
          id: "t3-q2",
          words: ["I", "refund", "haven't", "yet", "received", "a"],
          answer: ["I", "haven't", "received", "a", "refund", "yet"],
          hint: "Türkçesi: Henüz para iadesi almadım.",
        },
        {
          id: "t3-q3",
          words: ["a", "I", "refund", "full", "like", "would"],
          answer: ["I", "would", "like", "a", "full", "refund"],
          hint: "Türkçesi: Tam para iadesi istiyorum.",
        },
      ],
    },
  },
  {
    id: "b1-writing-replying-to-a-job-advert",
    level: "B1",
    title: "İş başvuru mesajı",
    titleEn: "Replying to a job advert",
    summary: "Learn how to write a short job application.",
    summaryTr: "Yarı zamanlı bir işe kısa ve etkili başvurmayı öğren.",
    glossary: {
      advertised: "ilan vermek",
      choice: "seçim",
      customers: "müşteri",
      gift: "hediye",
      impressive: "etkileyici",
      interview: "görüşme",
      languages: "dil",
      least: "en az",
      organised: "düzenli",
      served: "hizmet etmek",
    },
    model: {
      contactName: "Maple Bookshop",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "me",
          time: "12:57",
          text: "Dear Sir or Madam, I'm writing about the part-time job advertised in your window.",
          textTr:
            "Sayın Yetkili, vitrininizdeki yarı zamanlı iş ilanı hakkında yazıyorum.",
        },
        {
          id: "m2",
          sender: "them",
          time: "12:58",
          text: "Thank you for your message. Have you worked in a shop before?",
          textTr:
            "Mesajınız için teşekkürler. Daha önce bir mağazada çalıştınız mı?",
        },
        {
          id: "m3",
          sender: "me",
          time: "12:59",
          text: "Yes, I worked in a gift shop for two summers, where I served customers.",
          textTr:
            "Evet, iki yaz bir hediyelik eşya dükkânında çalışıp müşterilerle ilgilendim.",
        },
        {
          id: "m4",
          sender: "them",
          time: "13:01",
          text: "Why would you be a good choice for us?",
          textTr: "Sizi neden seçmeliyiz?",
        },
        {
          id: "m5",
          sender: "me",
          time: "13:03",
          text: "I'm organised, I speak two languages, and I read at least a book a week.",
          textTr:
            "Düzenliyim, iki dil biliyorum ve haftada en az bir kitap okuyorum.",
        },
        {
          id: "m6",
          sender: "them",
          time: "13:04",
          text: "Impressive! Could you come for an interview on Thursday?",
          textTr: "Etkileyici! Perşembe günü görüşmeye gelebilir misiniz?",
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
            title: "Work experience",
            titleTr: "İş deneyimi",
          },
          {
            id: "g2",
            title: "Skills",
            titleTr: "Beceriler",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "I trained new staff.",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "I'm good with numbers.",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "I speak two languages.",
            groupIndex: 1,
          },
          {
            id: "p4",
            text: "I'm well organised.",
            groupIndex: 1,
          },
          {
            id: "p5",
            text: "I served customers.",
            groupIndex: 0,
          },
          {
            id: "p6",
            text: "I worked in a gift shop.",
            groupIndex: 0,
          },
        ],
        hint: "Deneyimler geçmiş zamanda yazılmıştır.",
      },
      tips: [
        {
          en: "Say where you saw the advert.",
          tr: "İlanı nerede gördüğünü yaz.",
        },
        {
          en: "Choose skills that match the job.",
          tr: "İşe uygun becerileri seç.",
        },
        {
          en: "Check your spelling before you send it.",
          tr: "Göndermeden önce yazımını kontrol et.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What does 'part-time' mean?",
          options: [
            "working at a party",
            "fewer hours than a full job",
            "a job for one night",
          ],
          correctIndex: 1,
          hint: "Tam zamanlı olmayan iş.",
        },
        {
          id: "t1-q2",
          prompt: "Which skill suits a bookshop best?",
          options: [
            "I love recommending books.",
            "I can swim very fast.",
            "I never talk to people.",
          ],
          correctIndex: 0,
          hint: "İşle ilgili beceriyi seç.",
        },
        {
          id: "t1-q3",
          prompt: "Complete: I'm writing ___ the job in your window.",
          options: ["about", "for to", "of"],
          correctIndex: 0,
          hint: "Mesajın konusu bildiriliyor.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "Have you worked in a shop before?",
          options: [
            "Yes, I shop every day.",
            "Yes, for two summers.",
            "No, but I did last year.",
          ],
          correctIndex: 1,
          hint: "Çalışma deneyimi soruluyor.",
        },
        {
          id: "t2-q2",
          prompt: "Why would you be a good choice?",
          options: [
            "I'm organised and I love books.",
            "I choose the blue one.",
            "You would be good too.",
          ],
          correctIndex: 0,
          hint: "Güçlü yönlerini yaz.",
        },
        {
          id: "t2-q3",
          prompt: "Could you come on Thursday?",
          options: [
            "Yes, I came last Thursday.",
            "Yes, a blue suit.",
            "Yes, Thursday suits me well.",
          ],
          correctIndex: 2,
          hint: "Günün uygun olduğunu bildir.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["in", "a", "I", "worked", "shop", "gift"],
          answer: ["I", "worked", "in", "a", "gift", "shop"],
          hint: "Türkçesi: Bir hediyelik eşya dükkânında çalıştım.",
        },
        {
          id: "t3-q2",
          words: ["one", "at", "I", "week", "a", "book", "read", "least"],
          answer: ["I", "read", "at", "least", "one", "book", "a", "week"],
          hint: "Türkçesi: Haftada en az bir kitap okurum.",
        },
        {
          id: "t3-q3",
          words: ["I'm", "about", "the", "job", "part-time", "writing"],
          answer: ["I'm", "writing", "about", "the", "part-time", "job"],
          hint: "Türkçesi: Yarı zamanlı iş hakkında yazıyorum.",
        },
      ],
    },
  },
  {
    id: "b1-writing-replying-to-bad-news",
    level: "B1",
    title: "Kötü haber karşısında",
    titleEn: "Replying to bad news",
    summary: "Learn how to support a friend after bad news.",
    summaryTr: "Üzgün bir arkadaşa destek veren mesaj yazmayı öğren.",
    glossary: {
      anyone: "hiç kimse",
      decide: "karar vermek",
      disappointed: "hayal kırıklığına uğramış",
      fancy: "canı istemek",
      hard: "çok, sıkı",
      next: "sonra",
      proud: "gururlu",
      university: "üniversite",
    },
    model: {
      contactName: "Selim",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "11:36",
          text: "I didn't get into the university I wanted. I'm so disappointed.",
          textTr:
            "İstediğim üniversiteye giremedim. Çok hayal kırıklığına uğradım.",
        },
        {
          id: "m2",
          sender: "me",
          time: "11:37",
          text: "Oh Selim, I'm really sorry. I know how hard you worked.",
          textTr: "Ah Selim, çok üzgünüm. Ne kadar çalıştığını biliyorum.",
        },
        {
          id: "m3",
          sender: "them",
          time: "11:39",
          text: "I feel like I've let everyone down.",
          textTr: "Herkesi hayal kırıklığına uğratmışım gibi hissediyorum.",
        },
        {
          id: "m4",
          sender: "me",
          time: "11:41",
          text: "You haven't let anyone down. We're all proud of you.",
          textTr:
            "Kimseyi hayal kırıklığına uğratmadın. Hepimiz seninle gurur duyuyoruz.",
        },
        {
          id: "m5",
          sender: "them",
          time: "11:42",
          text: "Thanks. I just don't know what to do next.",
          textTr: "Sağ ol. Sadece şimdi ne yapacağımı bilmiyorum.",
        },
        {
          id: "m6",
          sender: "me",
          time: "11:43",
          text: "You don't have to decide today. Do you fancy a walk this evening?",
          textTr:
            "Bugün karar vermek zorunda değilsin. Bu akşam yürüyüşe çıkmak ister misin?",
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
            title: "Showing understanding",
            titleTr: "Anlayış gösterme",
          },
          {
            id: "g2",
            title: "Offering support",
            titleTr: "Destek sunma",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "That must be really difficult.",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "Do you fancy a walk?",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "I'm so sorry to hear that.",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "Call me at any time.",
            groupIndex: 1,
          },
          {
            id: "p5",
            text: "I'm here if you need me.",
            groupIndex: 1,
          },
          {
            id: "p6",
            text: "I know how hard you worked.",
            groupIndex: 0,
          },
        ],
        hint: "Destek sunanlar birlikte veya yanında olmayı önerir.",
      },
      tips: [
        {
          en: "Listen before you give solutions.",
          tr: "Çözüm sunmadan önce dinle.",
        },
        {
          en: "Avoid saying It's not a big deal.",
          tr: "It's not a big deal demekten kaçın.",
        },
        {
          en: "Offer something simple, like a walk.",
          tr: "Yürüyüş gibi basit bir şey öner.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What does 'let someone down' mean?",
          options: [
            "make someone short",
            "disappoint someone",
            "help someone sit",
          ],
          correctIndex: 1,
          hint: "Üzücü bir duyguyla ilgilidir.",
        },
        {
          id: "t1-q2",
          prompt: "Which message should you avoid?",
          options: [
            "I'm here if you need me.",
            "It's not a big deal, relax.",
            "I know how hard you worked.",
          ],
          correctIndex: 1,
          hint: "Duyguyu küçümseyen mesajı bul.",
        },
        {
          id: "t1-q3",
          prompt: "'Do you fancy a walk?' means...",
          options: [
            "Do you walk fast?",
            "Would you like a walk?",
            "Is walking expensive?",
          ],
          correctIndex: 1,
          hint: "Fancy istemek anlamında kullanılıyor.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "I'm so disappointed.",
          options: [
            "I'm really sorry to hear that.",
            "You should have studied.",
            "I'm never disappointed.",
          ],
          correctIndex: 0,
          hint: "Önce anlayış göster.",
        },
        {
          id: "t2-q2",
          prompt: "I don't know what to do next.",
          options: [
            "Next is after this.",
            "You don't have to decide now.",
            "I know what you did.",
          ],
          correctIndex: 1,
          hint: "Baskıyı azaltan cevabı seç.",
        },
        {
          id: "t2-q3",
          prompt: "Thanks for listening.",
          options: [
            "I listen to jazz a lot.",
            "You're thanking me too much.",
            "Any time, that's what friends are for.",
          ],
          correctIndex: 2,
          hint: "Sıcak bir karşılık ver.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["know", "how", "you", "I", "hard", "worked"],
          answer: ["I", "know", "how", "hard", "you", "worked"],
          hint: "Türkçesi: Ne kadar çok çalıştığını biliyorum.",
        },
        {
          id: "t3-q2",
          words: ["We", "are", "all", "you", "proud", "of"],
          answer: ["We", "are", "all", "proud", "of", "you"],
          hint: "Türkçesi: Hepimiz seninle gurur duyuyoruz.",
        },
        {
          id: "t3-q3",
          words: ["decide", "today", "don't", "You", "to", "have"],
          answer: ["You", "don't", "have", "to", "decide", "today"],
          hint: "Türkçesi: Bugün karar vermek zorunda değilsin.",
        },
      ],
    },
  },
  {
    id: "b1-writing-summarising-a-meeting",
    level: "B1",
    title: "Toplantı özeti",
    titleEn: "Summarising a meeting",
    summary: "Learn how to write a short meeting summary.",
    summaryTr: "Toplantıda alınan kararları kısaca yazmayı öğren.",
    glossary: {
      agreed: "anlaşmak",
      budget: "bütçe",
      client: "müşteri",
      decide: "karar vermek",
      design: "tasarım",
      increased: "artırmak",
      launch: "yayına almak",
      missed: "kaçırmak",
      responsible: "sorumlu",
      summary: "özet",
    },
    model: {
      contactName: "Project Team",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "18:17",
          text: "Sorry I missed the meeting. What did you decide?",
          textTr: "Toplantıyı kaçırdığım için üzgünüm. Neye karar verdiniz?",
        },
        {
          id: "m2",
          sender: "me",
          time: "18:18",
          text: "Here's a quick summary. We agreed to launch the website on the 1st of June.",
          textTr:
            "İşte kısa bir özet. Web sitesini 1 Haziran'da yayına almaya karar verdik.",
        },
        {
          id: "m3",
          sender: "them",
          time: "18:19",
          text: "Good. Who is doing the design?",
          textTr: "İyi. Tasarımı kim yapıyor?",
        },
        {
          id: "m4",
          sender: "me",
          time: "18:21",
          text: "Ece is responsible for the design, and you were asked to write the texts.",
          textTr: "Tasarımdan Ece sorumlu, metinleri yazman da senden istendi.",
        },
        {
          id: "m5",
          sender: "them",
          time: "18:23",
          text: "Fine. Did the client say anything about the budget?",
          textTr: "Tamam. Müşteri bütçe hakkında bir şey söyledi mi?",
        },
        {
          id: "m6",
          sender: "me",
          time: "18:24",
          text: "Yes, she said that it couldn't be increased.",
          textTr: "Evet, artırılamayacağını söyledi.",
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
            title: "Decisions",
            titleTr: "Kararlar",
          },
          {
            id: "g2",
            title: "Tasks",
            titleTr: "Görevler",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "The logo will be blue.",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "Ece will do the design.",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "It was decided to hire a writer.",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "We agreed to launch in June.",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "Ali has to call the client.",
            groupIndex: 1,
          },
          {
            id: "p6",
            text: "You need to write the texts.",
            groupIndex: 1,
          },
        ],
        hint: "Görevlerde işi yapacak bir kişi bulunur.",
      },
      tips: [
        {
          en: "Begin with the most important decision.",
          tr: "En önemli kararla başla.",
        },
        {
          en: "Write who does what and by when.",
          tr: "Kimin neyi, ne zamana kadar yapacağını yaz.",
        },
        {
          en: "Use reported speech: She said that...",
          tr: "Dolaylı anlatım kullan: She said that...",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "Complete: Ece is responsible ___ the design.",
          options: ["for", "of", "to"],
          correctIndex: 0,
          hint: "Responsible ile kullanılan sözcük.",
        },
        {
          id: "t1-q2",
          prompt:
            "She said, 'It can't be increased.' She said it ___ be increased.",
          options: ["won't have", "can't to", "couldn't"],
          correctIndex: 2,
          hint: "Dolaylı anlatımda can değişir.",
        },
        {
          id: "t1-q3",
          prompt: "What is a 'budget'?",
          options: [
            "the last day of a project",
            "a list of workers",
            "the money you can spend",
          ],
          correctIndex: 2,
          hint: "Projede harcanacak parayla ilgilidir.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "What did you decide?",
          options: [
            "We agreed to launch in June.",
            "We'll meet in room two.",
            "I couldn't decide on a cake.",
          ],
          correctIndex: 0,
          hint: "Alınan kararı yaz.",
        },
        {
          id: "t2-q2",
          prompt: "Who is doing the design?",
          options: [
            "Ece is responsible for it.",
            "It's designed very well.",
            "At the end of May.",
          ],
          correctIndex: 0,
          hint: "Kişi soruluyor.",
        },
        {
          id: "t2-q3",
          prompt: "Sorry I missed the meeting.",
          options: [
            "No problem, here's a summary.",
            "I missed you as well.",
            "The meeting is missing.",
          ],
          correctIndex: 0,
          hint: "Yardımcı ol.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["Here", "a", "quick", "is", "summary"],
          answer: ["Here", "is", "a", "quick", "summary"],
          hint: "Türkçesi: İşte kısa bir özet.",
        },
        {
          id: "t3-q2",
          words: ["asked", "write", "were", "You", "the", "texts", "to"],
          answer: ["You", "were", "asked", "to", "write", "the", "texts"],
          hint: "Türkçesi: Metinleri yazman istendi.",
        },
        {
          id: "t3-q3",
          words: ["design", "the", "Ece", "for", "is", "responsible"],
          answer: ["Ece", "is", "responsible", "for", "the", "design"],
          hint: "Türkçesi: Tasarımdan Ece sorumlu.",
        },
      ],
    },
  },
  {
    id: "b1-writing-reporting-a-repair",
    level: "B1",
    title: "Kiracıdan ev sahibine",
    titleEn: "Reporting a repair",
    summary: "Learn how to ask a landlady for a repair.",
    summaryTr: "Evdeki bir arızayı ev sahibine yazmayı öğren.",
    glossary: {
      bucket: "kova",
      fills: "dolmak",
      kitchen: "mutfak",
      leaking: "damlatmak",
      plumber: "tesisatçı",
      possible: "mümkün",
      repaired: "tamir etmek",
      tap: "musluk",
      until: "-e kadar",
    },
    model: {
      contactName: "Mrs Lane, Landlady",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "me",
          time: "09:21",
          text: "Good morning, Mrs Lane. The kitchen tap has started leaking.",
          textTr: "Günaydın Bayan Lane. Mutfak musluğu damlatmaya başladı.",
        },
        {
          id: "m2",
          sender: "them",
          time: "09:22",
          text: "Good morning. How bad is it?",
          textTr: "Günaydın. Ne kadar kötü?",
        },
        {
          id: "m3",
          sender: "me",
          time: "09:24",
          text: "I've put a bucket under it, but it fills up every few hours.",
          textTr: "Altına kova koydum ama birkaç saatte bir doluyor.",
        },
        {
          id: "m4",
          sender: "them",
          time: "09:26",
          text: "I see. I'll get it repaired as soon as possible.",
          textTr: "Anlıyorum. En kısa sürede tamir ettireceğim.",
        },
        {
          id: "m5",
          sender: "me",
          time: "09:28",
          text: "Thank you. I work until five, so the evening would be best.",
          textTr: "Teşekkürler. Beşe kadar çalışıyorum, akşam en uygunu olur.",
        },
        {
          id: "m6",
          sender: "them",
          time: "09:29",
          text: "All right. The plumber will be there at six today.",
          textTr: "Pekâlâ. Tesisatçı bugün altıda orada olacak.",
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
            title: "Things that go wrong",
            titleTr: "Bozulan şeyler",
          },
          {
            id: "g2",
            title: "Arranging a visit",
            titleTr: "Ziyareti ayarlama",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "I'm at home after five.",
            groupIndex: 1,
          },
          {
            id: "p2",
            text: "The evening would be best.",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "He can come at six.",
            groupIndex: 1,
          },
          {
            id: "p4",
            text: "The window won't close.",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "The tap is leaking.",
            groupIndex: 0,
          },
          {
            id: "p6",
            text: "The heating doesn't work.",
            groupIndex: 0,
          },
        ],
        hint: "Ziyaretle ilgili olanlar bir zaman bildirir.",
      },
      tips: [
        {
          en: "Describe the damage and how serious it is.",
          tr: "Hasarı ve ne kadar ciddi olduğunu anlat.",
        },
        {
          en: "Say what you have done so far.",
          tr: "Şimdiye kadar ne yaptığını yaz.",
        },
        {
          en: "Tell the landlady when you are at home.",
          tr: "Ev sahibine ne zaman evde olduğunu söyle.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What does a 'plumber' repair?",
          options: [
            "computers and phones",
            "cars and bikes",
            "water pipes and taps",
          ],
          correctIndex: 2,
          hint: "Musluk için çağrılan kişi.",
        },
        {
          id: "t1-q2",
          prompt: "'I'll get it repaired' means...",
          options: [
            "it can't be repaired",
            "someone else will repair it",
            "I repaired it myself",
          ],
          correctIndex: 1,
          hint: "Get + nesne + üçüncü hâl, işi başkasına yaptırmaktır.",
        },
        {
          id: "t1-q3",
          prompt: "What does 'leak' mean here?",
          options: [
            "become very hot",
            "lose water slowly",
            "make a loud noise",
          ],
          correctIndex: 1,
          hint: "Kova bu yüzden gerekiyor.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "How bad is it?",
          options: [
            "It's not my tap.",
            "It's in the kitchen.",
            "It fills a bucket every hour.",
          ],
          correctIndex: 2,
          hint: "Sorunun ciddiyetini anlat.",
        },
        {
          id: "t2-q2",
          prompt: "When are you at home?",
          options: [
            "Any day after five.",
            "In the third room.",
            "For two years now.",
          ],
          correctIndex: 0,
          hint: "Zaman soruluyor.",
        },
        {
          id: "t2-q3",
          prompt: "The plumber will come at six.",
          options: [
            "Great, I'm a plumber.",
            "Great, I'll be there.",
            "He came from Rome.",
          ],
          correctIndex: 1,
          hint: "Onayla.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["has", "leaking", "The", "started", "tap", "kitchen"],
          answer: ["The", "kitchen", "tap", "has", "started", "leaking"],
          hint: "Türkçesi: Mutfak musluğu damlatmaya başladı.",
        },
        {
          id: "t3-q2",
          words: ["get", "I'll", "tomorrow", "it", "repaired"],
          answer: ["I'll", "get", "it", "repaired", "tomorrow"],
          hint: "Türkçesi: Onu yarın tamir ettireceğim.",
        },
        {
          id: "t3-q3",
          words: ["it", "bucket", "I've", "put", "a", "under"],
          answer: ["I've", "put", "a", "bucket", "under", "it"],
          hint: "Türkçesi: Altına bir kova koydum.",
        },
      ],
    },
  },
  {
    id: "b1-writing-tips-for-a-visitor",
    level: "B1",
    title: "Şehir rehberi yazmak",
    titleEn: "Tips for a visitor",
    summary: "Learn how to write tips for a visitor to your city.",
    summaryTr: "Şehrine gelecek birine öneriler yazmayı öğren.",
    glossary: {
      avoid: "kaçınmak",
      crowds: "kalabalık",
      ferry: "vapur",
      history: "tarih",
      local: "yerli",
      miss: "kaçırmak",
      sunset: "gün batımı",
      tip: "öneri",
      touristy: "turistik",
      unforgettable: "unutulmaz",
      view: "manzara",
      worth: "değer",
    },
    model: {
      contactName: "Sofia",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "11:43",
          text: "I'm visiting Istanbul for the first time! What shouldn't I miss?",
          textTr: "İstanbul'a ilk kez geliyorum! Neyi kaçırmamalıyım?",
        },
        {
          id: "m2",
          sender: "me",
          time: "11:44",
          text: "If you like history, start with the old city. Go early to avoid the crowds.",
          textTr:
            "Tarih seviyorsan eski şehirle başla. Kalabalıktan kaçınmak için erken git.",
        },
        {
          id: "m3",
          sender: "them",
          time: "11:46",
          text: "Good tip! What's the best way to get around?",
          textTr: "İyi tavsiye! Dolaşmanın en iyi yolu ne?",
        },
        {
          id: "m4",
          sender: "me",
          time: "11:47",
          text: "The ferry. It's cheap, and the view at sunset is unforgettable.",
          textTr: "Vapur. Ucuz ve gün batımındaki manzara unutulmaz.",
        },
        {
          id: "m5",
          sender: "them",
          time: "11:49",
          text: "And where do local people eat?",
          textTr: "Peki yerliler nerede yemek yiyor?",
        },
        {
          id: "m6",
          sender: "me",
          time: "11:50",
          text: "In Kadikoy. It's less touristy, and the street food is worth trying.",
          textTr:
            "Kadıköy'de. Daha az turistik ve sokak lezzetleri denemeye değer.",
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
            title: "Recommending",
            titleTr: "Tavsiye etme",
          },
          {
            id: "g2",
            title: "Warning",
            titleTr: "Uyarma",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "The view is unforgettable.",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "Watch out for the traffic.",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "It's worth trying.",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "It can be quite touristy.",
            groupIndex: 1,
          },
          {
            id: "p5",
            text: "Don't miss the ferry ride.",
            groupIndex: 0,
          },
          {
            id: "p6",
            text: "Avoid the crowds at noon.",
            groupIndex: 1,
          },
        ],
        hint: "Avoid ve watch out uyarı bildirir.",
      },
      tips: [
        {
          en: "Think about what the visitor likes.",
          tr: "Ziyaretçinin nelerden hoşlandığını düşün.",
        },
        {
          en: "Use worth + -ing to recommend something.",
          tr: "Tavsiye için worth + -ing kullan.",
        },
        {
          en: "Add a tip that isn't in every guidebook.",
          tr: "Her rehberde olmayan bir öneri ekle.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "Complete: The food is worth ___ .",
          options: ["to try", "try", "trying"],
          correctIndex: 2,
          hint: "Worth'ten sonra -ing gelir.",
        },
        {
          id: "t1-q2",
          prompt: "What does 'avoid the crowds' mean?",
          options: [
            "join a large group",
            "stay away from many people",
            "wait in a long line",
          ],
          correctIndex: 1,
          hint: "Erken gitmenin nedeni.",
        },
        {
          id: "t1-q3",
          prompt: "Complete: If you ___ history, visit the old city.",
          options: ["like", "will like", "liked to"],
          correctIndex: 0,
          hint: "If cümlesinde geniş zaman gerekir.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "What shouldn't I miss?",
          options: [
            "I miss Istanbul too.",
            "You missed the ferry.",
            "The ferry ride at sunset.",
          ],
          correctIndex: 2,
          hint: "Mutlaka yapılması gerekeni öner.",
        },
        {
          id: "t2-q2",
          prompt: "What's the best way to get around?",
          options: [
            "By ferry, it's cheap.",
            "It gets better soon.",
            "Around six o'clock.",
          ],
          correctIndex: 0,
          hint: "Ulaşım soruluyor.",
        },
        {
          id: "t2-q3",
          prompt: "Where do local people eat?",
          options: [
            "They usually eat fish.",
            "At about eight in the evening.",
            "Mostly in Kadikoy.",
          ],
          correctIndex: 2,
          hint: "Yer soruluyor.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["The", "street", "food", "trying", "worth", "is"],
          answer: ["The", "street", "food", "is", "worth", "trying"],
          hint: "Türkçesi: Sokak lezzetleri denemeye değer.",
        },
        {
          id: "t3-q2",
          words: ["avoid", "the", "to", "Go", "crowds", "early"],
          answer: ["Go", "early", "to", "avoid", "the", "crowds"],
          hint: "Türkçesi: Kalabalıktan kaçınmak için erken git.",
        },
        {
          id: "t3-q3",
          words: ["is", "view", "sunset", "The", "at", "unforgettable"],
          answer: ["The", "view", "at", "sunset", "is", "unforgettable"],
          hint: "Türkçesi: Gün batımındaki manzara unutulmaz.",
        },
      ],
    },
  },
  {
    id: "b1-writing-an-environmental-campaign",
    level: "B1",
    title: "Çevre kampanyası",
    titleEn: "An environmental campaign",
    summary: "Learn how to write a short campaign message.",
    summaryTr: "İnsanları harekete geçiren kampanya metni yazmayı öğren.",
    glossary: {
      action: "eylem",
      attention: "dikkat",
      bottle: "şişe",
      bottles: "şişe",
      campaign: "kampanya",
      free: "ücretsiz",
      join: "katılmak",
      own: "kendi",
      plastic: "plastik",
      throws: "atmak",
    },
    model: {
      contactName: "School Eco Club",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "09:16",
          text: "We need a message for our plastic campaign. Any ideas?",
          textTr:
            "Plastik kampanyamız için bir mesaja ihtiyacımız var. Fikri olan?",
        },
        {
          id: "m2",
          sender: "me",
          time: "09:18",
          text: "How about this: Every year, our school throws away 9000 plastic bottles.",
          textTr:
            "Şuna ne dersiniz: Okulumuz her yıl 9000 plastik şişe atıyor.",
        },
        {
          id: "m3",
          sender: "them",
          time: "09:20",
          text: "Wow, that number really gets people's attention.",
          textTr: "Vay, bu sayı insanların gerçekten dikkatini çeker.",
        },
        {
          id: "m4",
          sender: "me",
          time: "09:21",
          text: "Then we ask: What if each of us brought our own bottle?",
          textTr: "Sonra soruyoruz: Ya her birimiz kendi şişesini getirse?",
        },
        {
          id: "m5",
          sender: "them",
          time: "09:22",
          text: "I like it. How should we finish?",
          textTr: "Beğendim. Nasıl bitirelim?",
        },
        {
          id: "m6",
          sender: "me",
          time: "09:24",
          text: "With a call to action: Join us on Friday and get a free bottle!",
          textTr:
            "Bir eylem çağrısıyla: Cuma günü bize katıl, ücretsiz bir şişe kazan!",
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
            title: "Getting attention",
            titleTr: "Dikkat çekme",
          },
          {
            id: "g2",
            title: "Calling to action",
            titleTr: "Harekete geçirme",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "Bring your own bottle.",
            groupIndex: 1,
          },
          {
            id: "p2",
            text: "Join us on Friday!",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "9000 bottles every year!",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "What if we could stop it?",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "Sign up today!",
            groupIndex: 1,
          },
          {
            id: "p6",
            text: "Did you know this?",
            groupIndex: 0,
          },
        ],
        hint: "Harekete geçirenler emir kipiyle başlar.",
      },
      tips: [
        {
          en: "Open with a surprising number or question.",
          tr: "Şaşırtıcı bir sayı veya soruyla başla.",
        },
        {
          en: "Speak directly to the reader.",
          tr: "Doğrudan okuyucuya seslen.",
        },
        {
          en: "Tell people exactly what to do.",
          tr: "İnsanlara tam olarak ne yapacaklarını söyle.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "Which is a call to action?",
          options: [
            "Many people use bottles.",
            "Sign up today!",
            "Plastic is a material.",
          ],
          correctIndex: 1,
          hint: "Okuyucudan bir şey isteyen cümle.",
        },
        {
          id: "t1-q2",
          prompt: "What does 'throw away' mean?",
          options: [
            "throw a ball far",
            "put in the rubbish",
            "give as a present",
          ],
          correctIndex: 1,
          hint: "Çöpe giden şişelerden söz ediliyor.",
        },
        {
          id: "t1-q3",
          prompt: "Which opening is the strongest?",
          options: [
            "We throw away 9000 bottles a year.",
            "This is a text about plastic.",
            "Hello, we are a club.",
          ],
          correctIndex: 0,
          hint: "Somut ve şaşırtıcı bir bilgi ara.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "How should we finish?",
          options: [
            "With a call to action.",
            "At the finish line.",
            "We finished at noon.",
          ],
          correctIndex: 0,
          hint: "Metnin sonu konuşuluyor.",
        },
        {
          id: "t2-q2",
          prompt: "Any ideas for the first line?",
          options: [
            "I was the first.",
            "The line is too long.",
            "Let's use a surprising number.",
          ],
          correctIndex: 2,
          hint: "Dikkat çeken bir giriş öner.",
        },
        {
          id: "t2-q3",
          prompt: "Will people read it?",
          options: [
            "Yes, they are red.",
            "Yes, if we keep it short.",
            "No, everyone will read it.",
          ],
          correctIndex: 1,
          hint: "Mantıklı koşulu seç.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["to", "school", "own", "Bring", "your", "bottle"],
          answer: ["Bring", "your", "own", "bottle", "to", "school"],
          hint: "Türkçesi: Okula kendi şişeni getir.",
        },
        {
          id: "t3-q2",
          words: ["Friday", "us", "Join", "on", "school", "after"],
          answer: ["Join", "us", "on", "Friday", "after", "school"],
          hint: "Türkçesi: Cuma günü okuldan sonra bize katıl.",
        },
        {
          id: "t3-q3",
          words: ["We", "away", "of", "throw", "bottles", "thousands"],
          answer: ["We", "throw", "away", "thousands", "of", "bottles"],
          hint: "Türkçesi: Binlerce şişeyi çöpe atıyoruz.",
        },
      ],
    },
  },
  {
    id: "b1-writing-asking-for-more-time",
    level: "B1",
    title: "Ödev için uzatma istemek",
    titleEn: "Asking for more time",
    summary: "Learn how to ask for an extension.",
    summaryTr: "Bir ödev için ek süre istemeyi öğren.",
    glossary: {
      completed: "tamamlamak",
      conclusion: "sonuç",
      delay: "gecikme",
      essay: "deneme",
      extension: "ek süre",
      reason: "neden",
      research: "araştırma",
      still: "hâlâ",
    },
    model: {
      contactName: "Professor Reed",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "me",
          time: "17:39",
          text: "Dear Professor Reed, I'm writing to ask for a short extension on my essay.",
          textTr:
            "Sayın Profesör Reed, denemem için kısa bir ek süre istemek üzere yazıyorum.",
        },
        {
          id: "m2",
          sender: "them",
          time: "17:40",
          text: "Hello, Irem. What is the reason for the delay?",
          textTr: "Merhaba İrem. Gecikmenin nedeni nedir?",
        },
        {
          id: "m3",
          sender: "me",
          time: "17:42",
          text: "I've been ill for a week, and I have a note from my doctor.",
          textTr: "Bir haftadır hastayım ve doktorumdan raporum var.",
        },
        {
          id: "m4",
          sender: "them",
          time: "17:44",
          text: "I'm sorry to hear that. How much have you completed?",
          textTr: "Bunu duyduğuma üzüldüm. Ne kadarını tamamladın?",
        },
        {
          id: "m5",
          sender: "me",
          time: "17:46",
          text: "I've finished the research, but I still need to write the conclusion.",
          textTr:
            "Araştırmayı bitirdim ama hâlâ sonuç bölümünü yazmam gerekiyor.",
        },
        {
          id: "m6",
          sender: "them",
          time: "17:47",
          text: "All right. You may hand it in by next Monday.",
          textTr: "Peki. En geç gelecek pazartesi teslim edebilirsin.",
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
            title: "Explaining your situation",
            titleTr: "Durumu açıklama",
          },
          {
            id: "g2",
            title: "Showing progress",
            titleTr: "İlerlemeyi gösterme",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "The first draft is ready.",
            groupIndex: 1,
          },
          {
            id: "p2",
            text: "My laptop was stolen.",
            groupIndex: 0,
          },
          {
            id: "p3",
            text: "Only the conclusion is left.",
            groupIndex: 1,
          },
          {
            id: "p4",
            text: "I have a doctor's note.",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "I've finished the research.",
            groupIndex: 1,
          },
          {
            id: "p6",
            text: "I've been ill for a week.",
            groupIndex: 0,
          },
        ],
        hint: "İlerleme gösterenler ödevin tamamlanan kısmından söz eder.",
      },
      tips: [
        {
          en: "Ask before the deadline, not after it.",
          tr: "Son tarihten sonra değil, önce iste.",
        },
        {
          en: "Be honest and give proof if you can.",
          tr: "Dürüst ol, mümkünse kanıt sun.",
        },
        {
          en: "Say how much time you need.",
          tr: "Ne kadar süreye ihtiyacın olduğunu yaz.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What is an 'extension'?",
          options: ["a new teacher", "extra time", "a longer essay"],
          correctIndex: 1,
          hint: "Ek süreyle ilgilidir.",
        },
        {
          id: "t1-q2",
          prompt: "What does 'hand it in' mean?",
          options: [
            "hold it in your hand",
            "give it to the teacher",
            "write it by hand",
          ],
          correctIndex: 1,
          hint: "Ödevi teslim etmek.",
        },
        {
          id: "t1-q3",
          prompt: "Complete: I've been ill ___ a week.",
          options: ["since", "from", "for"],
          correctIndex: 2,
          hint: "Süre belirtiliyor.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "What is the reason for the delay?",
          options: [
            "The train was red.",
            "I delayed the reason.",
            "I've been ill since Monday.",
          ],
          correctIndex: 2,
          hint: "Neden soruluyor.",
        },
        {
          id: "t2-q2",
          prompt: "How much have you completed?",
          options: [
            "It's much too expensive.",
            "I complete it every week.",
            "Everything except the conclusion.",
          ],
          correctIndex: 2,
          hint: "İlerlemeni belirt.",
        },
        {
          id: "t2-q3",
          prompt: "You may hand it in on Monday.",
          options: [
            "Thank you for understanding.",
            "My hand is better now.",
            "I may not like Mondays.",
          ],
          correctIndex: 0,
          hint: "Anlayış için teşekkür et.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["a", "week", "for", "been", "ill", "I've"],
          answer: ["I've", "been", "ill", "for", "a", "week"],
          hint: "Türkçesi: Bir haftadır hastayım.",
        },
        {
          id: "t3-q2",
          words: ["still", "conclusion", "write", "to", "I", "the", "need"],
          answer: ["I", "still", "need", "to", "write", "the", "conclusion"],
          hint: "Türkçesi: Hâlâ sonuç bölümünü yazmam gerekiyor.",
        },
        {
          id: "t3-q3",
          words: ["a", "my", "from", "note", "I", "have", "doctor"],
          answer: ["I", "have", "a", "note", "from", "my", "doctor"],
          hint: "Türkçesi: Doktorumdan raporum var.",
        },
      ],
    },
  },
  {
    id: "b1-writing-writing-a-social-media-post",
    level: "B1",
    title: "Sosyal medya paylaşımı",
    titleEn: "Writing a social media post",
    summary: "Learn how to write a short post about an experience.",
    summaryTr: "Bir deneyimi kısa bir paylaşımla anlatmayı öğren.",
    glossary: {
      amazing: "muhteşem",
      cheering: "tezahürat etmek",
      crowd: "kalabalık",
      exhausted: "bitkin",
      finally: "sonunda",
      honestly: "açıkçası",
      inspired: "ilham vermek",
      marathon: "maraton",
      proud: "gururlu",
      toughest: "zor",
      training: "antrenman",
    },
    model: {
      contactName: "Followers",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "me",
          time: "17:39",
          text: "I did it! After six months of training, I finally ran my first half marathon.",
          textTr:
            "Başardım! Altı aylık antrenmanın ardından sonunda ilk yarı maratonumu koştum.",
        },
        {
          id: "m2",
          sender: "them",
          time: "17:41",
          text: "Amazing! How do you feel?",
          textTr: "Muhteşem! Nasıl hissediyorsun?",
        },
        {
          id: "m3",
          sender: "me",
          time: "17:43",
          text: "Exhausted but proud. The last three kilometres were the toughest.",
          textTr: "Bitkin ama gururlu. Son üç kilometre en zoruydu.",
        },
        {
          id: "m4",
          sender: "them",
          time: "17:44",
          text: "Did you ever think about giving up?",
          textTr: "Hiç pes etmeyi düşündün mü?",
        },
        {
          id: "m5",
          sender: "me",
          time: "17:45",
          text: "Honestly, yes! But the crowd kept cheering, so I kept going.",
          textTr:
            "Açıkçası evet! Ama kalabalık tezahürat etmeye devam etti, ben de sürdürdüm.",
        },
        {
          id: "m6",
          sender: "them",
          time: "17:47",
          text: "You've inspired me to start running!",
          textTr: "Bana koşmaya başlama ilhamı verdin!",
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
            title: "Positive feelings",
            titleTr: "Olumlu duygular",
          },
          {
            id: "g2",
            title: "Difficult moments",
            titleTr: "Zor anlar",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "relieved",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "I was exhausted.",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "excited",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "I nearly gave up.",
            groupIndex: 1,
          },
          {
            id: "p5",
            text: "My legs were killing me.",
            groupIndex: 1,
          },
          {
            id: "p6",
            text: "proud",
            groupIndex: 0,
          },
        ],
        hint: "Zorlandığını anlatan cümleler ikinci gruba gider.",
      },
      tips: [
        {
          en: "Start with the main news.",
          tr: "Ana haberle başla.",
        },
        {
          en: "Be honest about the difficult part.",
          tr: "Zor kısım hakkında dürüst ol.",
        },
        {
          en: "Think about privacy before you post.",
          tr: "Paylaşmadan önce gizliliği düşün.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What does 'give up' mean?",
          options: ["stop trying", "give a present", "stand up"],
          correctIndex: 0,
          hint: "Pes etmekle ilgilidir.",
        },
        {
          id: "t1-q2",
          prompt: "Complete: The crowd kept ___ .",
          options: ["cheer", "to cheer", "cheering"],
          correctIndex: 2,
          hint: "Keep fiilinden sonra -ing gelir.",
        },
        {
          id: "t1-q3",
          prompt: "What does 'exhausted' mean?",
          options: ["a bit hungry", "extremely tired", "very excited"],
          correctIndex: 1,
          hint: "Uzun koşudan sonraki durum.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "How do you feel?",
          options: [
            "I feel it's a table.",
            "Tired but really proud.",
            "With my hands.",
          ],
          correctIndex: 1,
          hint: "Duygu soruluyor.",
        },
        {
          id: "t2-q2",
          prompt: "Did you think about giving up?",
          options: [
            "No, I gave up early.",
            "Yes, I gave it to her.",
            "Yes, but I kept going.",
          ],
          correctIndex: 2,
          hint: "Dürüst ve tutarlı cevabı seç.",
        },
        {
          id: "t2-q3",
          prompt: "You've inspired me!",
          options: [
            "I inspired the bus.",
            "That makes me so happy!",
            "You should be tired.",
          ],
          correctIndex: 1,
          hint: "İltifata sıcak karşılık ver.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["marathon", "ran", "finally", "my", "I", "first"],
          answer: ["I", "finally", "ran", "my", "first", "marathon"],
          hint: "Türkçesi: Sonunda ilk maratonumu koştum.",
        },
        {
          id: "t3-q2",
          words: ["crowd", "cheering", "kept", "us", "for", "The"],
          answer: ["The", "crowd", "kept", "cheering", "for", "us"],
          hint: "Türkçesi: Kalabalık bize tezahürat etmeyi sürdürdü.",
        },
        {
          id: "t3-q3",
          words: ["last", "was", "the", "part", "The", "toughest"],
          answer: ["The", "last", "part", "was", "the", "toughest"],
          hint: "Türkçesi: Son bölüm en zoruydu.",
        },
      ],
    },
  },
  {
    id: "b1-writing-selling-something-online",
    level: "B1",
    title: "Tarif edilen ürün",
    titleEn: "Selling something online",
    summary: "Learn how to describe a used item for sale.",
    summaryTr: "İkinci el bir ürünü dürüstçe tanıtmayı öğren.",
    glossary: {
      accept: "kabul etmek",
      available: "satışta, uygun",
      condition: "durum",
      damage: "hasar",
      frame: "kadro",
      helmet: "kask",
      hoping: "ummak",
      include: "dahil etmek",
      perfectly: "kusursuzca",
      scratch: "çizik",
      still: "hâlâ",
    },
    model: {
      contactName: "Interested Buyer",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "09:42",
          text: "Hi! Is the bike still available?",
          textTr: "Merhaba! Bisiklet hâlâ satılık mı?",
        },
        {
          id: "m2",
          sender: "me",
          time: "09:44",
          text: "Yes, it is. It's two years old and in good condition.",
          textTr: "Evet, satılık. İki yaşında ve durumu iyi.",
        },
        {
          id: "m3",
          sender: "them",
          time: "09:46",
          text: "Is there any damage?",
          textTr: "Herhangi bir hasar var mı?",
        },
        {
          id: "m4",
          sender: "me",
          time: "09:48",
          text: "There's a small scratch on the frame, but it works perfectly. I've added a photo.",
          textTr:
            "Kadroda küçük bir çizik var ama kusursuz çalışıyor. Bir fotoğraf ekledim.",
        },
        {
          id: "m5",
          sender: "them",
          time: "09:50",
          text: "Would you accept a hundred pounds?",
          textTr: "Yüz pound kabul eder misiniz?",
        },
        {
          id: "m6",
          sender: "me",
          time: "09:52",
          text: "I was hoping for a hundred and twenty, but I'll include the helmet.",
          textTr: "Yüz yirmi umuyordum ama kaskı da veririm.",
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
            title: "Condition",
            titleTr: "Ürünün durumu",
          },
          {
            id: "g2",
            title: "Price",
            titleTr: "Fiyat",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "The helmet is included.",
            groupIndex: 1,
          },
          {
            id: "p2",
            text: "It's as good as new.",
            groupIndex: 0,
          },
          {
            id: "p3",
            text: "It has a small scratch.",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "I'm asking for a hundred pounds.",
            groupIndex: 1,
          },
          {
            id: "p5",
            text: "It works perfectly.",
            groupIndex: 0,
          },
          {
            id: "p6",
            text: "Would you accept less?",
            groupIndex: 1,
          },
        ],
        hint: "Fiyat grubundakiler pazarlıkla ilgilidir.",
      },
      tips: [
        {
          en: "Be honest about any damage.",
          tr: "Hasar konusunda dürüst ol.",
        },
        {
          en: "Give the age, size and condition.",
          tr: "Yaşını, boyutunu ve durumunu yaz.",
        },
        {
          en: "Meet in a public place to sell it.",
          tr: "Satış için halka açık bir yerde buluş.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "'In good condition' means...",
          options: [
            "it has been washed",
            "it is very cheap",
            "it has few problems",
          ],
          correctIndex: 2,
          hint: "Ürünün durumunu anlatır.",
        },
        {
          id: "t1-q2",
          prompt: "Why should you mention the scratch?",
          options: [
            "to be honest with the buyer",
            "to raise the price",
            "to make it sound new",
          ],
          correctIndex: 0,
          hint: "İpucu 1'e bak.",
        },
        {
          id: "t1-q3",
          prompt: "What does 'available' mean here?",
          options: ["easy to carry", "broken again", "not sold yet"],
          correctIndex: 2,
          hint: "Alıcının ilk sorusu.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "Is there any damage?",
          options: [
            "Just a small scratch.",
            "It's a hundred pounds.",
            "No, only a big hole.",
          ],
          correctIndex: 0,
          hint: "Hasarı dürüstçe yaz.",
        },
        {
          id: "t2-q2",
          prompt: "Would you accept a hundred?",
          options: [
            "Could you go up to a hundred and ten?",
            "I accept your apology.",
            "A hundred is a number.",
          ],
          correctIndex: 0,
          hint: "Pazarlık yap.",
        },
        {
          id: "t2-q3",
          prompt: "Is it still available?",
          options: [
            "Yes, I sold it yesterday.",
            "It's a very still day.",
            "Yes, would you like to see it?",
          ],
          correctIndex: 2,
          hint: "Satışta olduğunu bildir.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["bike", "Is", "still", "the", "available"],
          answer: ["Is", "the", "bike", "still", "available"],
          hint: "Türkçesi: Bisiklet hâlâ satılık mı?",
        },
        {
          id: "t3-q2",
          words: ["in", "good", "very", "It", "condition", "is"],
          answer: ["It", "is", "in", "very", "good", "condition"],
          hint: "Türkçesi: Durumu çok iyi.",
        },
        {
          id: "t3-q3",
          words: ["is", "it", "on", "a", "small", "scratch", "There"],
          answer: ["There", "is", "a", "small", "scratch", "on", "it"],
          hint: "Türkçesi: Üzerinde küçük bir çizik var.",
        },
      ],
    },
  },
  {
    id: "b1-writing-what-would-you-do",
    level: "B1",
    title: "Hayali seçimler",
    titleEn: "What would you do?",
    summary: "Learn how to write about imaginary situations.",
    summaryTr:
      "Hayali bir durum hakkında ikinci tip koşul cümlesiyle yazmayı öğren.",
    glossary: {
      bored: "sıkılmış",
      complicated: "karmaşık",
      fewer: "az",
      million: "milyon",
      parents: "anne baba",
      probably: "muhtemelen",
      question: "soru",
      sweet: "tatlı",
      won: "kazanmak",
    },
    model: {
      contactName: "Dylan",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "14:40",
          text: "Quick question for my blog: What would you do if you won a million pounds?",
          textTr:
            "Blogum için kısa bir soru: Bir milyon pound kazansan ne yapardın?",
        },
        {
          id: "m2",
          sender: "me",
          time: "14:41",
          text: "If I won that much, I'd buy my parents a house by the sea.",
          textTr:
            "O kadar kazansam anneme ve babama deniz kenarında bir ev alırdım.",
        },
        {
          id: "m3",
          sender: "them",
          time: "14:42",
          text: "That's sweet! Would you stop working?",
          textTr: "Ne tatlı! Çalışmayı bırakır mıydın?",
        },
        {
          id: "m4",
          sender: "me",
          time: "14:43",
          text: "Probably not. I'd get bored, but I'd work fewer hours.",
          textTr: "Muhtemelen hayır. Sıkılırdım ama daha az saat çalışırdım.",
        },
        {
          id: "m5",
          sender: "them",
          time: "14:44",
          text: "Would you tell people about the money?",
          textTr: "İnsanlara paradan bahseder miydin?",
        },
        {
          id: "m6",
          sender: "me",
          time: "14:46",
          text: "Only my family. If everyone knew, life would get complicated!",
          textTr: "Sadece aileme. Herkes bilse hayat karmaşıklaşırdı!",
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
            title: "The condition",
            titleTr: "Koşul",
          },
          {
            id: "g2",
            title: "The result",
            titleTr: "Sonuç",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "Life would get complicated.",
            groupIndex: 1,
          },
          {
            id: "p2",
            text: "if I had more time",
            groupIndex: 0,
          },
          {
            id: "p3",
            text: "I'd learn to paint.",
            groupIndex: 1,
          },
          {
            id: "p4",
            text: "if everyone knew",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "if I won a million pounds",
            groupIndex: 0,
          },
          {
            id: "p6",
            text: "I'd buy a house.",
            groupIndex: 1,
          },
        ],
        hint: "Koşul bölümü if ile başlar.",
      },
      tips: [
        {
          en: "Use the past simple after if.",
          tr: "If'ten sonra past simple kullan.",
        },
        {
          en: "Use would in the result.",
          tr: "Sonuç bölümünde would kullan.",
        },
        {
          en: "Explain your choice with a reason.",
          tr: "Seçimini bir nedenle açıkla.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "Complete: If I ___ a million, I'd travel.",
          options: ["win", "would win", "won"],
          correctIndex: 2,
          hint: "If'ten sonra geçmiş zaman biçimi gerekir.",
        },
        {
          id: "t1-q2",
          prompt: "Complete: If I had time, I ___ to paint.",
          options: ["will learn", "learned", "would learn"],
          correctIndex: 2,
          hint: "Hayali sonucu anlatıyor.",
        },
        {
          id: "t1-q3",
          prompt: "Is this situation real? 'If I won a million...'",
          options: [
            "No, it's imaginary.",
            "Yes, it happened.",
            "Yes, it's a plan.",
          ],
          correctIndex: 0,
          hint: "İkinci tip koşul hayalidir.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "Would you stop working?",
          options: [
            "No, I'm not stopping here.",
            "Yes, I stopped yesterday.",
            "No, I'd get bored.",
          ],
          correctIndex: 2,
          hint: "Hayali duruma uygun cevap.",
        },
        {
          id: "t2-q2",
          prompt: "What would you buy first?",
          options: [
            "I'll be the first.",
            "I bought some milk.",
            "I'd buy a house.",
          ],
          correctIndex: 2,
          hint: "Would içeren cevabı seç.",
        },
        {
          id: "t2-q3",
          prompt: "Would you tell people?",
          options: [
            "I told a story.",
            "People are kind.",
            "Only my close family.",
          ],
          correctIndex: 2,
          hint: "Kime söyleyeceğini yaz.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["I", "house", "by", "would", "sea", "a", "buy", "the"],
          answer: ["I", "would", "buy", "a", "house", "by", "the", "sea"],
          hint: "Türkçesi: Deniz kenarında bir ev alırdım.",
        },
        {
          id: "t3-q2",
          words: ["money", "you", "would", "the", "do", "with", "What"],
          answer: ["What", "would", "you", "do", "with", "the", "money"],
          hint: "Türkçesi: Parayla ne yapardın?",
        },
        {
          id: "t3-q3",
          words: ["get", "would", "complicated", "very", "Life"],
          answer: ["Life", "would", "get", "very", "complicated"],
          hint: "Türkçesi: Hayat çok karmaşıklaşırdı.",
        },
      ],
    },
  },
  {
    id: "b1-writing-replying-to-a-wedding-invitation",
    level: "B1",
    title: "Düğün davetine cevap",
    titleEn: "Replying to a wedding invitation",
    summary: "Learn how to reply to a formal invitation.",
    summaryTr: "Resmî bir davete uygun biçimde cevap vermeyi öğren.",
    glossary: {
      both: "her ikisi",
      caterers: "yemek firması",
      celebrating: "kutlamak",
      delighted: "çok memnun",
      forward: "ileriye",
      guest: "misafir",
      join: "katılmak",
      vegetarian: "vejetaryen",
      wedding: "düğün",
    },
    model: {
      contactName: "Jade and Tim",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "10:36",
          text: "We would love you to join us at our wedding on the 14th of September.",
          textTr: "14 Eylül'deki düğünümüzde bizimle olmanızı çok isteriz.",
        },
        {
          id: "m2",
          sender: "me",
          time: "10:37",
          text: "Congratulations to you both! I'd be delighted to come.",
          textTr: "İkinizi de tebrik ederim! Gelmekten büyük mutluluk duyarım.",
        },
        {
          id: "m3",
          sender: "them",
          time: "10:39",
          text: "Wonderful! Will you be bringing a guest?",
          textTr: "Harika! Yanınızda bir misafir getirecek misiniz?",
        },
        {
          id: "m4",
          sender: "me",
          time: "10:41",
          text: "Yes, my sister, if that's all right. She's vegetarian, by the way.",
          textTr: "Evet, uygunsa kız kardeşimi. Bu arada kendisi vejetaryen.",
        },
        {
          id: "m5",
          sender: "them",
          time: "10:42",
          text: "Of course! We'll let the caterers know.",
          textTr: "Elbette! Yemek firmasına bildiririz.",
        },
        {
          id: "m6",
          sender: "me",
          time: "10:44",
          text: "Thank you. We're really looking forward to celebrating with you.",
          textTr: "Teşekkürler. Sizinle kutlamayı dört gözle bekliyoruz.",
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
            title: "Accepting formally",
            titleTr: "Resmî biçimde kabul etme",
          },
          {
            id: "g2",
            title: "Declining politely",
            titleTr: "Kibarca reddetme",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "We look forward to it.",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "We happily accept your invitation.",
            groupIndex: 0,
          },
          {
            id: "p3",
            text: "Unfortunately, I can't attend.",
            groupIndex: 1,
          },
          {
            id: "p4",
            text: "I'm sorry to miss it.",
            groupIndex: 1,
          },
          {
            id: "p5",
            text: "I'd be delighted to come.",
            groupIndex: 0,
          },
          {
            id: "p6",
            text: "I'm afraid I'll be abroad.",
            groupIndex: 1,
          },
        ],
        hint: "Unfortunately ve afraid olumsuz habere hazırlar.",
      },
      tips: [
        {
          en: "Reply soon so that the couple can plan.",
          tr: "Çiftin plan yapabilmesi için kısa sürede cevap ver.",
        },
        {
          en: "Mention any food needs.",
          tr: "Yemekle ilgili özel durumları belirt.",
        },
        {
          en: "Use look forward to + -ing.",
          tr: "Look forward to + -ing kullan.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "Complete: We look forward to ___ with you.",
          options: ["celebrated", "celebrating", "celebrate"],
          correctIndex: 1,
          hint: "Bu kalıptaki to'dan sonra -ing gelir.",
        },
        {
          id: "t1-q2",
          prompt: "What does 'delighted' mean?",
          options: ["rather bored", "very pleased", "badly lit"],
          correctIndex: 1,
          hint: "Resmî ve olumlu bir sözcüktür.",
        },
        {
          id: "t1-q3",
          prompt: "Which politely says no?",
          options: [
            "I don't want to come.",
            "Maybe, who knows?",
            "Unfortunately, I can't attend.",
          ],
          correctIndex: 2,
          hint: "Hem net hem nazik olmalı.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "Will you be bringing a guest?",
          options: [
            "No, he's coming with me.",
            "Yes, I guessed it.",
            "Yes, my sister, please.",
          ],
          correctIndex: 2,
          hint: "Yanındaki kişi soruluyor.",
        },
        {
          id: "t2-q2",
          prompt: "Do you have any food needs?",
          options: [
            "Yes, I'm vegetarian.",
            "Yes, I need a chair.",
            "No, I ate it already.",
          ],
          correctIndex: 0,
          hint: "Beslenme durumunu yaz.",
        },
        {
          id: "t2-q3",
          prompt: "We'd love you to join us.",
          options: [
            "I joined a gym in May.",
            "I'd be delighted, thank you.",
            "I love you both as well.",
          ],
          correctIndex: 1,
          hint: "Daveti resmî biçimde kabul et.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["I", "be", "delighted", "come", "would", "to"],
          answer: ["I", "would", "be", "delighted", "to", "come"],
          hint: "Türkçesi: Gelmekten mutluluk duyarım.",
        },
        {
          id: "t3-q2",
          words: ["can't", "wedding", "the", "Unfortunately", "I", "attend"],
          answer: ["Unfortunately", "I", "can't", "attend", "the", "wedding"],
          hint: "Türkçesi: Maalesef düğüne katılamıyorum.",
        },
        {
          id: "t3-q3",
          words: ["She", "is", "by", "way", "vegetarian", "the"],
          answer: ["She", "is", "vegetarian", "by", "the", "way"],
          hint: "Türkçesi: Bu arada kendisi vejetaryen.",
        },
      ],
    },
  },
  {
    id: "b1-writing-giving-feedback-on-a-course",
    level: "B1",
    title: "Çevrimiçi ders deneyimi",
    titleEn: "Giving feedback on a course",
    summary: "Learn how to give useful feedback on a course.",
    summaryTr: "Bir kurs hakkında yapıcı geri bildirim yazmayı öğren.",
    glossary: {
      although: "-e rağmen",
      beginners: "yeni başlayan",
      clear: "açık",
      exercises: "egzersiz",
      follow: "takip etmek",
      helpful: "faydalı",
      mostly: "çoğunlukla",
      overall: "genel olarak",
      photography: "fotoğrafçılık",
      practice: "alıştırma",
      suggestions: "öneri",
    },
    model: {
      contactName: "Course Team",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "16:32",
          text: "You've finished the photography course! What did you think of it?",
          textTr: "Fotoğrafçılık kursunu bitirdiniz! Nasıl buldunuz?",
        },
        {
          id: "m2",
          sender: "me",
          time: "16:33",
          text: "Overall, it was very helpful. The videos were clear and easy to follow.",
          textTr:
            "Genel olarak çok faydalıydı. Videolar açık ve takip etmesi kolaydı.",
        },
        {
          id: "m3",
          sender: "them",
          time: "16:34",
          text: "Was the level right for you?",
          textTr: "Seviyesi size uygun muydu?",
        },
        {
          id: "m4",
          sender: "me",
          time: "16:36",
          text: "Mostly, although the last two lessons were too fast for beginners.",
          textTr:
            "Çoğunlukla, gerçi son iki ders yeni başlayanlar için fazla hızlıydı.",
        },
        {
          id: "m5",
          sender: "them",
          time: "16:37",
          text: "Thank you. Do you have any suggestions?",
          textTr: "Teşekkürler. Bir öneriniz var mı?",
        },
        {
          id: "m6",
          sender: "me",
          time: "16:39",
          text: "It would be helpful to have more practice exercises after each lesson.",
          textTr:
            "Her dersten sonra daha fazla alıştırma olması faydalı olurdu.",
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
            title: "Strengths",
            titleTr: "Güçlü yönler",
          },
          {
            id: "g2",
            title: "Suggestions",
            titleTr: "Öneriler",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "The videos were clear.",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "More practice would be helpful.",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "I'd add a short test.",
            groupIndex: 1,
          },
          {
            id: "p4",
            text: "The teacher explained things well.",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "The last lessons could be slower.",
            groupIndex: 1,
          },
          {
            id: "p6",
            text: "It was easy to follow.",
            groupIndex: 0,
          },
        ],
        hint: "Would ve could ile kurulanlar öneridir.",
      },
      tips: [
        {
          en: "Give your general opinion first: Overall...",
          tr: "Önce genel görüşünü yaz: Overall...",
        },
        {
          en: "Use although to connect two different ideas.",
          tr: "İki farklı fikri bağlamak için although kullan.",
        },
        {
          en: "Turn every criticism into a suggestion.",
          tr: "Her eleştiriyi bir öneriye dönüştür.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "Complete: It was good, ___ it was a bit fast.",
          options: ["so", "although", "because"],
          correctIndex: 1,
          hint: "Karşıt iki fikir bağlanıyor.",
        },
        {
          id: "t1-q2",
          prompt: "What does 'overall' mean?",
          options: ["at the top", "every day", "in general"],
          correctIndex: 2,
          hint: "Genel görüş bildirir.",
        },
        {
          id: "t1-q3",
          prompt: "Which feedback is the most useful?",
          options: [
            "Add a short test after each lesson.",
            "It was bad.",
            "I don't know, whatever.",
          ],
          correctIndex: 0,
          hint: "Uygulanabilir bir öneri ara.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "What did you think of it?",
          options: [
            "I was thinking of lunch.",
            "I think, so I am.",
            "Overall, it was very helpful.",
          ],
          correctIndex: 2,
          hint: "Genel görüşünü yaz.",
        },
        {
          id: "t2-q2",
          prompt: "Was the level right for you?",
          options: [
            "No, it was on the left.",
            "Yes, mostly, but it got harder.",
            "Yes, on level three upstairs.",
          ],
          correctIndex: 1,
          hint: "Zorluk seviyesi soruluyor.",
        },
        {
          id: "t2-q3",
          prompt: "Do you have any suggestions?",
          options: [
            "No, I have two of them.",
            "More exercises would be great.",
            "I suggested it was Monday.",
          ],
          correctIndex: 1,
          hint: "Bir öneri yaz.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["to", "videos", "easy", "were", "follow", "The"],
          answer: ["The", "videos", "were", "easy", "to", "follow"],
          hint: "Türkçesi: Videoların takibi kolaydı.",
        },
        {
          id: "t3-q2",
          words: ["lessons", "last", "too", "The", "fast", "were"],
          answer: ["The", "last", "lessons", "were", "too", "fast"],
          hint: "Türkçesi: Son dersler fazla hızlıydı.",
        },
        {
          id: "t3-q3",
          words: ["More", "helpful", "very", "practice", "would", "be"],
          answer: ["More", "practice", "would", "be", "very", "helpful"],
          hint: "Türkçesi: Daha fazla alıştırma çok faydalı olurdu.",
        },
      ],
    },
  },
  {
    id: "b1-writing-giving-detailed-advice",
    level: "B1",
    title: "Sağlıklı alışkanlıklar",
    titleEn: "Giving detailed advice",
    summary: "Learn how to give advice with reasons.",
    summaryTr: "Bir konuda nedenleriyle ayrıntılı tavsiye yazmayı öğren.",
    glossary: {
      alarm: "alarm",
      breaks: "mola",
      busy: "meşgul",
      desk: "masa",
      exercise: "egzersiz",
      forget: "unutmak",
      ideal: "ideal",
      ouch: "ah",
      pressure: "baskı",
      stretch: "esnemek",
    },
    model: {
      contactName: "Arda",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "15:03",
          text: "I spend ten hours a day at my desk, and my back is killing me.",
          textTr: "Günde on saat masa başındayım ve sırtım çok ağrıyor.",
        },
        {
          id: "m2",
          sender: "me",
          time: "15:05",
          text: "Ouch! Have you thought about taking short breaks every hour?",
          textTr: "Ah! Her saat kısa molalar vermeyi düşündün mü?",
        },
        {
          id: "m3",
          sender: "them",
          time: "15:06",
          text: "I always forget when I'm busy.",
          textTr: "Meşgulken hep unutuyorum.",
        },
        {
          id: "m4",
          sender: "me",
          time: "15:08",
          text: "If I were you, I'd set an alarm. It only takes two minutes to stretch.",
          textTr:
            "Yerinde olsam alarm kurardım. Esnemek yalnızca iki dakika sürüyor.",
        },
        {
          id: "m5",
          sender: "them",
          time: "15:10",
          text: "That might work. What about exercise?",
          textTr: "Bu işe yarayabilir. Peki ya egzersiz?",
        },
        {
          id: "m6",
          sender: "me",
          time: "15:12",
          text: "Swimming is ideal because it doesn't put pressure on your back.",
          textTr: "Yüzme ideal çünkü sırtına baskı yapmaz.",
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
            title: "Giving advice",
            titleTr: "Tavsiye verme",
          },
          {
            id: "g2",
            title: "Giving a reason",
            titleTr: "Neden belirtme",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "It only takes two minutes.",
            groupIndex: 1,
          },
          {
            id: "p2",
            text: "If I were you, I'd rest.",
            groupIndex: 0,
          },
          {
            id: "p3",
            text: "You ought to see a doctor.",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "because it's good for your back",
            groupIndex: 1,
          },
          {
            id: "p5",
            text: "Have you thought about swimming?",
            groupIndex: 0,
          },
          {
            id: "p6",
            text: "so that you don't get tired",
            groupIndex: 1,
          },
        ],
        hint: "Neden bildirenler tavsiyenin faydasını açıklar.",
      },
      tips: [
        {
          en: "Use If I were you, I'd to give advice.",
          tr: "Tavsiye vermek için If I were you, I'd kullan.",
        },
        {
          en: "Always explain why it helps.",
          tr: "Neden işe yarayacağını her zaman açıkla.",
        },
        {
          en: "Suggest a doctor for a serious problem.",
          tr: "Ciddi sorunlarda doktora gitmesini öner.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "Complete: If I ___ you, I'd set an alarm.",
          options: ["am", "were", "would be"],
          correctIndex: 1,
          hint: "Tavsiye kalıbındaki biçimi hatırla.",
        },
        {
          id: "t1-q2",
          prompt: "'My back is killing me' means...",
          options: [
            "my back hurts a lot",
            "I'm in great danger",
            "someone is behind me",
          ],
          correctIndex: 0,
          hint: "Abartılı bir ağrı ifadesidir.",
        },
        {
          id: "t1-q3",
          prompt: "Complete: You ___ see a doctor.",
          options: ["ought to", "ought", "should to"],
          correctIndex: 0,
          hint: "Should ile aynı anlamdadır.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "I always forget to take breaks.",
          options: [
            "You could set an alarm.",
            "I broke it too.",
            "You could forget me.",
          ],
          correctIndex: 0,
          hint: "Çözüm öner.",
        },
        {
          id: "t2-q2",
          prompt: "What about exercise?",
          options: [
            "I have a big back.",
            "Page ten, exercise two.",
            "Swimming is great for your back.",
          ],
          correctIndex: 2,
          hint: "Uygun bir spor öner.",
        },
        {
          id: "t2-q3",
          prompt: "My back is killing me.",
          options: [
            "Who is behind you?",
            "Please call the police!",
            "Have you seen a doctor?",
          ],
          correctIndex: 2,
          hint: "Sağlık sorununa uygun cevap ver.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["would", "I", "you,", "If", "rest", "I", "were"],
          answer: ["If", "I", "were", "you,", "I", "would", "rest"],
          hint: "Türkçesi: Yerinde olsam dinlenirdim.",
        },
        {
          id: "t3-q2",
          words: ["about", "thought", "Have", "swimming", "you"],
          answer: ["Have", "you", "thought", "about", "swimming"],
          hint: "Türkçesi: Yüzmeyi düşündün mü?",
        },
        {
          id: "t3-q3",
          words: ["It", "two", "only", "takes", "minutes"],
          answer: ["It", "only", "takes", "two", "minutes"],
          hint: "Türkçesi: Yalnızca iki dakika sürüyor.",
        },
      ],
    },
  },
  {
    id: "b1-writing-proposing-an-event",
    level: "B1",
    title: "Kütüphaneye teklif",
    titleEn: "Proposing an event",
    summary: "Learn how to propose an event to a library.",
    summaryTr: "Bir kuruma etkinlik fikrini tanıtmayı öğren.",
    glossary: {
      activities: "etkinlik",
      agreed: "kabul etmek",
      choose: "seçmek",
      local: "yerel",
      monthly: "aylık",
      needed: "ihtiyaç duymak",
      nowhere: "hiçbir yer",
      offer: "teklif etmek",
      run: "yönetmek",
      suggest: "önermek",
      teenagers: "genç",
    },
    model: {
      contactName: "Town Library",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "me",
          time: "10:36",
          text: "Hello. I'd like to suggest a monthly book club for teenagers.",
          textTr:
            "Merhaba. Gençler için aylık bir kitap kulübü önermek istiyorum.",
        },
        {
          id: "m2",
          sender: "them",
          time: "10:38",
          text: "Interesting idea! Why do you think it's needed?",
          textTr: "İlginç fikir! Neden gerekli olduğunu düşünüyorsunuz?",
        },
        {
          id: "m3",
          sender: "me",
          time: "10:39",
          text: "Most local activities are for children, so teenagers have nowhere to go.",
          textTr:
            "Yereldeki etkinliklerin çoğu çocuklar için, gençlerin gidecek yeri yok.",
        },
        {
          id: "m4",
          sender: "them",
          time: "10:40",
          text: "Who would run the club?",
          textTr: "Kulübü kim yönetirdi?",
        },
        {
          id: "m5",
          sender: "me",
          time: "10:42",
          text: "Two teachers have already agreed to help, and I'd choose the books.",
          textTr:
            "İki öğretmen yardım etmeyi kabul etti bile, kitapları da ben seçerdim.",
        },
        {
          id: "m6",
          sender: "them",
          time: "10:44",
          text: "We could offer you a room for free on Saturdays.",
          textTr: "Size cumartesi günleri ücretsiz bir oda verebiliriz.",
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
            title: "The need",
            titleTr: "İhtiyaç",
          },
          {
            id: "g2",
            title: "The plan",
            titleTr: "Plan",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "There are few activities here.",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "Two teachers will help.",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "Teenagers have nowhere to go.",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "We'd meet once a month.",
            groupIndex: 1,
          },
          {
            id: "p5",
            text: "Many people have asked for it.",
            groupIndex: 0,
          },
          {
            id: "p6",
            text: "I'd choose the books.",
            groupIndex: 1,
          },
        ],
        hint: "Plan bildirenler kimin ne yapacağını anlatır.",
      },
      tips: [
        {
          en: "Explain the need before the plan.",
          tr: "Plandan önce ihtiyacı açıkla.",
        },
        {
          en: "Show that you have already prepared something.",
          tr: "Şimdiden hazırlık yaptığını göster.",
        },
        {
          en: "Say clearly what you need from them.",
          tr: "Onlardan ne istediğini açıkça yaz.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What does 'monthly' mean?",
          options: ["once a month", "for one month", "every weekend"],
          correctIndex: 0,
          hint: "Sıklık bildirir.",
        },
        {
          id: "t1-q2",
          prompt: "Who would 'run the club'?",
          options: [
            "the youngest reader",
            "the fastest member",
            "the person who organises it",
          ],
          correctIndex: 2,
          hint: "Run burada yönetmek demektir.",
        },
        {
          id: "t1-q3",
          prompt: "What makes the proposal stronger?",
          options: [
            "I'm not sure about the details.",
            "Two teachers have agreed to help.",
            "I had the idea in the shower.",
          ],
          correctIndex: 1,
          hint: "Hazırlık yapıldığını gösteren cümle.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "Why is it needed?",
          options: [
            "Because I'm needing.",
            "There's nothing for teenagers here.",
            "It needs two chairs.",
          ],
          correctIndex: 1,
          hint: "İhtiyacı açıkla.",
        },
        {
          id: "t2-q2",
          prompt: "Who would run the club?",
          options: [
            "Two teachers and I would.",
            "It runs on Saturdays.",
            "We'd run five kilometres.",
          ],
          correctIndex: 0,
          hint: "Kişiler soruluyor.",
        },
        {
          id: "t2-q3",
          prompt: "We could offer you a room.",
          options: [
            "I'd like one with a bed.",
            "The room offered me tea.",
            "That would be perfect, thank you.",
          ],
          correctIndex: 2,
          hint: "Teklifi kabul et.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["We", "a", "month", "once", "would", "meet"],
          answer: ["We", "would", "meet", "once", "a", "month"],
          hint: "Türkçesi: Ayda bir kez buluşurduk.",
        },
        {
          id: "t3-q2",
          words: ["to", "Teenagers", "nowhere", "go", "here", "have"],
          answer: ["Teenagers", "have", "nowhere", "to", "go", "here"],
          hint: "Türkçesi: Burada gençlerin gidecek yeri yok.",
        },
        {
          id: "t3-q3",
          words: ["have", "to", "teachers", "agreed", "Two", "help"],
          answer: ["Two", "teachers", "have", "agreed", "to", "help"],
          hint: "Türkçesi: İki öğretmen yardım etmeyi kabul etti.",
        },
      ],
    },
  },
  {
    id: "b1-writing-clearing-up-a-misunderstanding",
    level: "B1",
    title: "Yanlış anlaşılmayı düzeltmek",
    titleEn: "Clearing up a misunderstanding",
    summary: "Learn how to clear up a misunderstanding.",
    summaryTr: "Yazılı bir yanlış anlaşılmayı sakince çözmeyi öğren.",
    glossary: {
      angry: "kızgın",
      bit: "biraz",
      cold: "soğuk",
      feelings: "duygu",
      fine: "iyi, uygun",
      hurry: "acele",
      meant: "kastetmek",
      smile: "gülücük",
      sounded: "gibi gelmek",
      typing: "yazmak, tuşlamak",
      upset: "üzgün",
    },
    model: {
      contactName: "Gizem",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "10:04",
          text: "Your last message was a bit cold. Are you angry with me?",
          textTr: "Son mesajın biraz soğuktu. Bana kızgın mısın?",
        },
        {
          id: "m2",
          sender: "me",
          time: "10:05",
          text: "Not at all! I'm sorry if it sounded that way. I was typing in a hurry.",
          textTr:
            "Hiç de değil! Öyle anlaşıldıysa özür dilerim. Aceleyle yazıyordum.",
        },
        {
          id: "m3",
          sender: "them",
          time: "10:07",
          text: "Oh, good. When you wrote Fine., I thought you were upset.",
          textTr: "Oh, iyi. Fine. yazınca üzgün olduğunu düşündüm.",
        },
        {
          id: "m4",
          sender: "me",
          time: "10:08",
          text: "I just meant that the time was fine for me.",
          textTr: "Yalnızca saatin bana uyduğunu kastettim.",
        },
        {
          id: "m5",
          sender: "them",
          time: "10:09",
          text: "I see! It's hard to read feelings in a text.",
          textTr: "Anladım! Mesajda duyguları okumak zor.",
        },
        {
          id: "m6",
          sender: "me",
          time: "10:11",
          text: "You're right. Next time, I'll add a smile or just call you.",
          textTr:
            "Haklısın. Bir dahaki sefere bir gülücük ekler ya da seni ararım.",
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
            title: "Checking the meaning",
            titleTr: "Anlamı kontrol etme",
          },
          {
            id: "g2",
            title: "Clarifying",
            titleTr: "Açıklık getirme",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "Did I say something wrong?",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "That's not what I meant.",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "I'm sorry if it sounded cold.",
            groupIndex: 1,
          },
          {
            id: "p4",
            text: "Are you angry with me?",
            groupIndex: 0,
          },
          {
            id: "p5",
            text: "I just meant that I agree.",
            groupIndex: 1,
          },
          {
            id: "p6",
            text: "What did you mean by that?",
            groupIndex: 0,
          },
        ],
        hint: "Meaning soran cümleler birinci gruba gider.",
      },
      tips: [
        {
          en: "Ask before you decide someone is angry.",
          tr: "Birinin kızgın olduğuna karar vermeden önce sor.",
        },
        {
          en: "Use I meant to explain your words.",
          tr: "Sözlerini açıklamak için I meant kullan.",
        },
        {
          en: "Call if a message feels too serious.",
          tr: "Mesaj fazla ciddileşirse ara.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "What does a 'cold' message mean here?",
          options: ["a winter message", "an unfriendly one", "an old message"],
          correctIndex: 1,
          hint: "Mesajın tonuyla ilgilidir.",
        },
        {
          id: "t1-q2",
          prompt: "Complete: That's not what I ___ .",
          options: ["meant", "mean it", "meaning"],
          correctIndex: 0,
          hint: "Mean fiilinin geçmiş hâli gerekir.",
        },
        {
          id: "t1-q3",
          prompt: "Which message could sound cold?",
          options: ["Fine.", "Sounds great, thanks!", "Perfect, see you then!"],
          correctIndex: 0,
          hint: "En kısa ve duygusuz olanı seç.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "Are you angry with me?",
          options: [
            "Yes, not at all.",
            "No, I'm hungry with you.",
            "Not at all, I was just busy.",
          ],
          correctIndex: 2,
          hint: "Endişeyi gider.",
        },
        {
          id: "t2-q2",
          prompt: "What did you mean by that?",
          options: [
            "You are very mean.",
            "I just meant I was tired.",
            "By bus, I think.",
          ],
          correctIndex: 1,
          hint: "Kastettiğini açıkla.",
        },
        {
          id: "t2-q3",
          prompt: "It's hard to read feelings in a text.",
          options: [
            "True, calling is often better.",
            "Feelings are in books.",
            "I read a hard text.",
          ],
          correctIndex: 0,
          hint: "Görüşe katıl.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["not", "meant", "is", "That", "what", "I"],
          answer: ["That", "is", "not", "what", "I", "meant"],
          hint: "Türkçesi: Kastettiğim bu değil.",
        },
        {
          id: "t3-q2",
          words: ["I", "in", "typing", "was", "a", "hurry"],
          answer: ["I", "was", "typing", "in", "a", "hurry"],
          hint: "Türkçesi: Aceleyle yazıyordum.",
        },
        {
          id: "t3-q3",
          words: ["sounded", "I'm", "if", "cold", "it", "sorry"],
          answer: ["I'm", "sorry", "if", "it", "sounded", "cold"],
          hint: "Türkçesi: Soğuk göründüyse özür dilerim.",
        },
      ],
    },
  },
  {
    id: "b1-writing-how-things-have-changed",
    level: "B1",
    title: "Eski ve yeni",
    titleEn: "How things have changed",
    summary: "Learn how to write about changes over time.",
    summaryTr: "Bir yerin nasıl değiştiğini yazmayı öğren.",
    glossary: {
      built: "inşa etmek",
      changes: "değişiklik",
      cleaned: "temizlemek",
      collecting: "toplamak",
      dark: "karanlık",
      fields: "tarla",
      less: "daha az",
      memories: "anı",
      positive: "olumlu",
      river: "nehir",
      though: "gerçi",
      town: "kasaba",
    },
    model: {
      contactName: "Local History Page",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "12:12",
          text: "We're collecting memories of our town. What was it like when you were a child?",
          textTr: "Kasabamıza dair anıları topluyoruz. Siz çocukken nasıldı?",
        },
        {
          id: "m2",
          sender: "me",
          time: "12:14",
          text: "It used to be much smaller. We would play in the fields until dark.",
          textTr:
            "Eskiden çok daha küçüktü. Hava kararana kadar tarlalarda oynardık.",
        },
        {
          id: "m3",
          sender: "them",
          time: "12:15",
          text: "What is there now?",
          textTr: "Şimdi orada ne var?",
        },
        {
          id: "m4",
          sender: "me",
          time: "12:17",
          text: "A shopping centre has been built there. The river has been cleaned, though.",
          textTr:
            "Oraya bir alışveriş merkezi yapıldı. Nehir temizlendi gerçi.",
        },
        {
          id: "m5",
          sender: "them",
          time: "12:19",
          text: "Do you think the changes are positive?",
          textTr: "Sizce değişiklikler olumlu mu?",
        },
        {
          id: "m6",
          sender: "me",
          time: "12:21",
          text: "Some are. There are more jobs, but people know each other less.",
          textTr:
            "Bazıları öyle. Daha çok iş var ama insanlar birbirini daha az tanıyor.",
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
            title: "In the past",
            titleTr: "Geçmişte",
          },
          {
            id: "g2",
            title: "Now",
            titleTr: "Şimdi",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "We used to play in the fields.",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "A shopping centre has been built.",
            groupIndex: 1,
          },
          {
            id: "p3",
            text: "Everyone knew each other.",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "There are more jobs.",
            groupIndex: 1,
          },
          {
            id: "p5",
            text: "The river has been cleaned.",
            groupIndex: 1,
          },
          {
            id: "p6",
            text: "There were few cars.",
            groupIndex: 0,
          },
        ],
        hint: "Used to geçmişte kalmış bir durumu anlatır.",
      },
      tips: [
        {
          en: "Use used to for things that are different now.",
          tr: "Artık farklı olan şeyler için used to kullan.",
        },
        {
          en: "Use has been + verb for recent changes.",
          tr: "Yeni değişiklikler için has been + fiil kullan.",
        },
        {
          en: "Compare: more, less, better, worse.",
          tr: "Karşılaştır: more, less, better, worse.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "Complete: The river has ___ cleaned.",
          options: ["being", "been", "be"],
          correctIndex: 1,
          hint: "Edilgen present perfect gerekiyor.",
        },
        {
          id: "t1-q2",
          prompt: "'The town used to be small' means...",
          options: [
            "it is still small",
            "it isn't small now",
            "it will be small",
          ],
          correctIndex: 1,
          hint: "Geçmişteki durum değişmiştir.",
        },
        {
          id: "t1-q3",
          prompt: "Which describes a change?",
          options: [
            "The school is in the town.",
            "I like schools.",
            "A new school has been built.",
          ],
          correctIndex: 2,
          hint: "Yeni bir gelişmeyi anlatan cümle.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "What was it like in the past?",
          options: [
            "It will be past ten.",
            "It was quieter and smaller.",
            "I liked it in the box.",
          ],
          correctIndex: 1,
          hint: "Geçmişi tarif et.",
        },
        {
          id: "t2-q2",
          prompt: "What is there now?",
          options: [
            "It was a field.",
            "It's ten to nine.",
            "A shopping centre.",
          ],
          correctIndex: 2,
          hint: "Şu anki durum soruluyor.",
        },
        {
          id: "t2-q3",
          prompt: "Are the changes positive?",
          options: [
            "Yes, I need change for the bus.",
            "They changed their shoes.",
            "Some are, but not all of them.",
          ],
          correctIndex: 2,
          hint: "Dengeli bir görüş yaz.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["The", "used", "much", "town", "to", "be", "smaller"],
          answer: ["The", "town", "used", "to", "be", "much", "smaller"],
          hint: "Türkçesi: Kasaba eskiden çok daha küçüktü.",
        },
        {
          id: "t3-q2",
          words: ["A", "been", "has", "there", "built", "shopping", "centre"],
          answer: ["A", "shopping", "centre", "has", "been", "built", "there"],
          hint: "Türkçesi: Oraya bir alışveriş merkezi yapıldı.",
        },
        {
          id: "t3-q3",
          words: ["know", "People", "less", "other", "now", "each"],
          answer: ["People", "know", "each", "other", "less", "now"],
          hint: "Türkçesi: İnsanlar artık birbirini daha az tanıyor.",
        },
      ],
    },
  },
  {
    id: "b1-writing-a-formal-thank-you-email",
    level: "B1",
    title: "Teşekkür e-postası",
    titleEn: "A formal thank-you email",
    summary: "Learn how to write a thank-you email after an interview.",
    summaryTr: "İş görüşmesinden sonra teşekkür e-postası yazmayı öğren.",
    glossary: {
      candidates: "aday",
      contact: "iletişime geçmek",
      especially: "özellikle",
      expect: "beklemek",
      further: "başka, ilave",
      glad: "memnun",
      pleasure: "zevk",
      result: "sonuç",
      scientists: "bilim insanı",
    },
    model: {
      contactName: "Dr Novak",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "me",
          time: "17:15",
          text: "Dear Dr Novak, thank you for taking the time to meet me yesterday.",
          textTr:
            "Sayın Dr. Novak, dün benimle görüşmeye zaman ayırdığınız için teşekkür ederim.",
        },
        {
          id: "m2",
          sender: "them",
          time: "17:17",
          text: "You're welcome, Tuna. It was a pleasure to meet you.",
          textTr: "Rica ederim Tuna. Tanıştığımıza memnun oldum.",
        },
        {
          id: "m3",
          sender: "me",
          time: "17:19",
          text: "I especially enjoyed hearing about your work with young scientists.",
          textTr:
            "Özellikle genç bilim insanlarıyla yaptığınız çalışmaları dinlemek hoşuma gitti.",
        },
        {
          id: "m4",
          sender: "them",
          time: "17:20",
          text: "I'm glad to hear it. Do you have any further questions?",
          textTr: "Bunu duyduğuma sevindim. Başka sorunuz var mı?",
        },
        {
          id: "m5",
          sender: "me",
          time: "17:21",
          text: "Just one. When can I expect to hear about the result?",
          textTr: "Yalnızca bir tane. Sonucu ne zaman öğrenebilirim?",
        },
        {
          id: "m6",
          sender: "them",
          time: "17:23",
          text: "We'll contact all the candidates by the end of the week.",
          textTr: "Tüm adaylarla hafta sonuna kadar iletişime geçeceğiz.",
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
            title: "Formal",
            titleTr: "Resmî",
          },
          {
            id: "g2",
            title: "Informal",
            titleTr: "Samimi",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "Dear Dr Novak,",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "Thank you for taking the time.",
            groupIndex: 0,
          },
          {
            id: "p3",
            text: "Yours sincerely,",
            groupIndex: 0,
          },
          {
            id: "p4",
            text: "See ya!",
            groupIndex: 1,
          },
          {
            id: "p5",
            text: "Thanks a million!",
            groupIndex: 1,
          },
          {
            id: "p6",
            text: "Hey there!",
            groupIndex: 1,
          },
        ],
        hint: "Kısa ve gündelik sözler samimidir.",
      },
      tips: [
        {
          en: "Send the email within a day.",
          tr: "E-postayı bir gün içinde gönder.",
        },
        {
          en: "Mention something specific from the meeting.",
          tr: "Görüşmeden belirli bir ayrıntıdan söz et.",
        },
        {
          en: "Ask politely about the next step.",
          tr: "Sonraki adımı kibarca sor.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "Complete: Thank you for ___ the time to meet me.",
          options: ["take", "taking", "took"],
          correctIndex: 1,
          hint: "For'dan sonra -ing gelir.",
        },
        {
          id: "t1-q2",
          prompt: "Which ending suits a formal email?",
          options: ["See ya!", "Yours sincerely,", "Hugs,"],
          correctIndex: 1,
          hint: "Resmî kapanışı seç.",
        },
        {
          id: "t1-q3",
          prompt: "What is a 'candidate'?",
          options: [
            "the owner of a company",
            "a person who wants the job",
            "a kind of email",
          ],
          correctIndex: 1,
          hint: "Görüşmeye katılan kişi.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "Do you have any further questions?",
          options: [
            "Yes, it's further than that.",
            "No, but I have one question.",
            "Yes, when will I hear from you?",
          ],
          correctIndex: 2,
          hint: "Kibar bir soru sor.",
        },
        {
          id: "t2-q2",
          prompt: "It was a pleasure to meet you.",
          options: [
            "Yes, I ate the meat.",
            "It was a pressure too.",
            "The pleasure was mine.",
          ],
          correctIndex: 2,
          hint: "Resmî karşılığı seç.",
        },
        {
          id: "t2-q3",
          prompt: "We'll contact you by Friday.",
          options: [
            "Thank you, I look forward to it.",
            "I'm by the window.",
            "You contacted my lens.",
          ],
          correctIndex: 0,
          hint: "Beklediğini belirt.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["taking", "you", "for", "the", "time", "Thank"],
          answer: ["Thank", "you", "for", "taking", "the", "time"],
          hint: "Türkçesi: Zaman ayırdığınız için teşekkür ederim.",
        },
        {
          id: "t3-q2",
          words: ["the", "expect", "can", "result", "I", "When"],
          answer: ["When", "can", "I", "expect", "the", "result"],
          hint: "Türkçesi: Sonucu ne zaman bekleyebilirim?",
        },
        {
          id: "t3-q3",
          words: ["was", "to", "It", "you", "meet", "pleasure", "a"],
          answer: ["It", "was", "a", "pleasure", "to", "meet", "you"],
          hint: "Türkçesi: Sizinle tanışmak bir zevkti.",
        },
      ],
    },
  },
  {
    id: "b1-writing-writing-about-a-book",
    level: "B1",
    title: "Kitap kulübü mesajı",
    titleEn: "Writing about a book",
    summary: "Learn how to summarise a book and give your opinion.",
    summaryTr: "Okuduğun bir kitabı özetleyip yorumlamayı öğren.",
    glossary: {
      annoying: "sinir bozucu",
      beginning: "başlangıç",
      chapter: "bölüm",
      character: "karakter",
      developed: "gelişmek",
      novel: "roman",
      reach: "ulaşmak",
      set: "geçen (hikâye)",
      strangers: "yabancı",
      trusts: "güvenmek",
      village: "köy",
    },
    model: {
      contactName: "Book Club",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "16:45",
          text: "Who has finished this month's novel? No spoilers, please!",
          textTr: "Bu ayın romanını kim bitirdi? Lütfen sonunu söylemeyin!",
        },
        {
          id: "m2",
          sender: "me",
          time: "16:46",
          text: "I have! It's set in a small fishing village where nobody trusts strangers.",
          textTr:
            "Ben bitirdim! Hikâye, kimsenin yabancılara güvenmediği küçük bir balıkçı köyünde geçiyor.",
        },
        {
          id: "m3",
          sender: "them",
          time: "16:48",
          text: "What did you think of the main character?",
          textTr: "Ana karakter hakkında ne düşündün?",
        },
        {
          id: "m4",
          sender: "me",
          time: "16:50",
          text: "At first I found her annoying, but she grew on me as the story developed.",
          textTr:
            "Başta sinir bozucu buldum ama hikâye ilerledikçe ona ısındım.",
        },
        {
          id: "m5",
          sender: "them",
          time: "16:52",
          text: "Is it easy to read?",
          textTr: "Okuması kolay mı?",
        },
        {
          id: "m6",
          sender: "me",
          time: "16:53",
          text: "The beginning is slow, but once you reach chapter five, you can't put it down.",
          textTr:
            "Başı yavaş ama beşinci bölüme gelince elinden bırakamıyorsun.",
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
            title: "The story",
            titleTr: "Hikâye",
          },
          {
            id: "g2",
            title: "Your opinion",
            titleTr: "Görüşün",
          },
        ],
        phrases: [
          {
            id: "p1",
            text: "The hero is a young doctor.",
            groupIndex: 0,
          },
          {
            id: "p2",
            text: "It takes place in winter.",
            groupIndex: 0,
          },
          {
            id: "p3",
            text: "I found the hero annoying.",
            groupIndex: 1,
          },
          {
            id: "p4",
            text: "The beginning is a bit slow.",
            groupIndex: 1,
          },
          {
            id: "p5",
            text: "It's set in a village.",
            groupIndex: 0,
          },
          {
            id: "p6",
            text: "I couldn't put it down.",
            groupIndex: 1,
          },
        ],
        hint: "Görüşler beğeni veya eleştiri içerir.",
      },
      tips: [
        {
          en: "Say where and when the story takes place.",
          tr: "Hikâyenin nerede ve ne zaman geçtiğini yaz.",
        },
        {
          en: "Use the present simple to describe the plot.",
          tr: "Konuyu anlatmak için geniş zaman kullan.",
        },
        {
          en: "Never give away the ending.",
          tr: "Sonunu asla açıklama.",
        },
      ],
      task1: [
        {
          id: "t1-q1",
          prompt: "'I can't put it down' means the book is...",
          options: ["very sad", "very exciting", "very heavy"],
          correctIndex: 1,
          hint: "Kitabı elinden bırakamamak.",
        },
        {
          id: "t1-q2",
          prompt: "What is a 'spoiler'?",
          options: [
            "information that reveals the ending",
            "a person who hates books",
            "a page that is missing",
          ],
          correctIndex: 0,
          hint: "Kulüpte istenmeyen şey.",
        },
        {
          id: "t1-q3",
          prompt: "Complete: a village ___ nobody trusts strangers",
          options: ["which", "where", "who"],
          correctIndex: 1,
          hint: "Bir yer tanımlanıyor.",
        },
      ],
      task2: [
        {
          id: "t2-q1",
          prompt: "What did you think of the hero?",
          options: [
            "I think she's at home.",
            "She was annoying at first.",
            "He thought about me.",
          ],
          correctIndex: 1,
          hint: "Karakter hakkında yorum yap.",
        },
        {
          id: "t2-q2",
          prompt: "Where is it set?",
          options: [
            "In a small fishing village.",
            "I set it for seven.",
            "On the top shelf.",
          ],
          correctIndex: 0,
          hint: "Hikâyenin geçtiği yer soruluyor.",
        },
        {
          id: "t2-q3",
          prompt: "Is it easy to read?",
          options: [
            "Yes, once you get past chapter one.",
            "No, I read it easily.",
            "Yes, it's red and easy.",
          ],
          correctIndex: 0,
          hint: "Tutarlı bir yorum yaz.",
        },
      ],
      task3: [
        {
          id: "t3-q1",
          words: ["story", "set", "in", "The", "is", "a", "village"],
          answer: ["The", "story", "is", "set", "in", "a", "village"],
          hint: "Türkçesi: Hikâye bir köyde geçiyor.",
        },
        {
          id: "t3-q2",
          words: ["the", "down", "I", "put", "book", "couldn't"],
          answer: ["I", "couldn't", "put", "the", "book", "down"],
          hint: "Türkçesi: Kitabı elimden bırakamadım.",
        },
        {
          id: "t3-q3",
          words: ["bit", "The", "is", "a", "slow", "beginning"],
          answer: ["The", "beginning", "is", "a", "bit", "slow"],
          hint: "Türkçesi: Başı biraz yavaş.",
        },
      ],
    },
  },
];
