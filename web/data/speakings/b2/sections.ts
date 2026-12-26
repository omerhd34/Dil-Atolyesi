import type { SpeakingSection } from "@/data/speakings/types";

export const b2SpeakingSections: SpeakingSection[] = [
  {
    id: "b2-speaking-asking-for-a-raise",
    level: "B2",
    title: "Maaş Görüşmesi",
    titleEn: "Asking for a Raise",
    summaryTr: "Yöneticiyle maaş artışı konusunda müzakere etme.",
    glossary: {
      appreciate: "takdir etmek, anlamak",
      delivered: "teslim edildi",
      given: "göz önüne alındığında",
      reasonable: "makul",
      reviewing: "yeniden değerlendirme",
      schedule: "program, takvim",
      tight: "kısıtlı",
    },
    model: {
      contactName: "Mr Carter",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "me",
          time: "09:04",
          text: "Thanks for making time. I'd like to discuss my salary, given how my role has changed.",
          textTr:
            "Zaman ayırdığınız için teşekkürler. Görevimin nasıl değiştiğini göz önüne alarak maaşımı konuşmak istiyorum.",
        },
        {
          id: "m2",
          sender: "them",
          time: "09:06",
          text: "Go ahead. I'm aware you've taken on a lot this year.",
          textTr: "Buyurun. Bu yıl çok iş üstlendiğinizin farkındayım.",
        },
        {
          id: "m3",
          sender: "me",
          time: "09:08",
          text: "I've been leading two projects, and both were delivered ahead of schedule.",
          textTr:
            "İki projeyi yönetiyorum ve ikisi de planlanandan önce teslim edildi.",
        },
        {
          id: "m4",
          sender: "them",
          time: "09:09",
          text: "That's true, but our budget is rather tight at the moment.",
          textTr: "Doğru ama şu anda bütçemiz oldukça kısıtlı.",
        },
        {
          id: "m5",
          sender: "me",
          time: "09:10",
          text: "I appreciate that. Would you be open to reviewing it again in three months?",
          textTr:
            "Bunu anlıyorum. Üç ay sonra yeniden değerlendirmeye açık olur musunuz?",
        },
        {
          id: "m6",
          sender: "them",
          time: "09:11",
          text: "That sounds reasonable. Let's put it in writing.",
          textTr: "Makul görünüyor. Bunu yazıya dökelim.",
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
            prompt: "Do people in your country talk openly about salaries?",
            promptTr: "Ülkende insanlar maaşları açıkça konuşur mu?",
          },
          {
            id: "p2",
            prompt: "How would you prepare for a salary talk?",
            promptTr: "Maaş görüşmesine nasıl hazırlanırdın?",
          },
          {
            id: "p3",
            prompt: "What besides money keeps people in a job?",
            promptTr: "İnsanları bir işte paradan başka ne tutar?",
          },
          {
            id: "p4",
            prompt: "Describe a time you had to negotiate.",
            promptTr: "Pazarlık etmek zorunda kaldığın bir anı anlat.",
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
            prompt: "Ask your manager for more responsibility.",
            promptTr: "Yöneticinden daha fazla sorumluluk iste.",
          },
          {
            id: "b2",
            prompt: "You are the manager. Refuse a raise politely.",
            promptTr: "Sen yöneticisin. Zam talebini kibarca reddet.",
          },
          {
            id: "b3",
            prompt: "List your three strongest achievements at work or school.",
            promptTr: "İşte veya okulda en güçlü üç başarını sırala.",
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
            prompt: "Should all salaries be public?",
            promptTr: "Bütün maaşlar herkese açık olmalı mı?",
          },
          {
            id: "c2",
            prompt: "Are you comfortable talking about money?",
            promptTr: "Para hakkında konuşmak seni rahatsız eder mi?",
          },
          {
            id: "c3",
            prompt: "Is loyalty to a company still valued?",
            promptTr: "Bir şirkete bağlılık hâlâ değer görüyor mu?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Our budget is rather tight at the moment",
          speakWhenDoneTr: "Bütçemiz şu anda oldukça kısıtlı.",
          words: [
            { answer: "our", letters: ["o", "r", "u"] },
            { answer: "budget", letters: ["b", "d", "t", "g", "u", "e"] },
            { answer: "is", letters: ["s", "i"] },
            { answer: "rather", letters: ["t", "r", "a", "r", "h", "e"] },
            { answer: "tight", letters: ["t", "g", "t", "h", "i"] },
            { answer: "at", letters: ["t", "a"] },
            { answer: "the", letters: ["e", "h", "t"] },
            { answer: "moment", letters: ["m", "m", "o", "n", "e", "t"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Let us put the agreement in writing",
          speakWhenDoneTr: "Anlaşmayı yazıya dökelim.",
          words: [
            { answer: "let", letters: ["t", "l", "e"] },
            { answer: "us", letters: ["s", "u"] },
            { answer: "put", letters: ["u", "t", "p"] },
            { answer: "the", letters: ["t", "e", "h"] },
            {
              answer: "agreement",
              letters: ["g", "e", "n", "e", "r", "m", "t", "a", "e"],
            },
            { answer: "in", letters: ["n", "i"] },
            { answer: "writing", letters: ["g", "i", "i", "r", "t", "w", "n"] },
          ],
        },
      ],
    },
  },
  {
    id: "b2-speaking-the-remote-work-debate",
    level: "B2",
    title: "Uzaktan Çalışma",
    titleEn: "The Remote Work Debate",
    summaryTr: "Evden çalışmanın artı ve eksilerini tartışma.",
    glossary: {
      actually: "gerçekten",
      claim: "iddia etmek",
      collaborate: "iş birliği yapmak",
      commute: "işe gidiş geliş",
      defeats: "boşa çıkarır",
      flexible: "esnek",
      propose: "önermek",
      purpose: "amaç",
    },
    model: {
      contactName: "Marcus",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "14:33",
          text: "The company wants us back in the office four days a week.",
          textTr: "Şirket haftada dört gün ofise dönmemizi istiyor.",
        },
        {
          id: "m2",
          sender: "me",
          time: "14:34",
          text: "Four? That defeats the whole purpose of flexible working.",
          textTr: "Dört mü? Bu, esnek çalışmanın bütün amacını boşa çıkarıyor.",
        },
        {
          id: "m3",
          sender: "them",
          time: "14:35",
          text: "They claim that people collaborate better face to face.",
          textTr:
            "İnsanların yüz yüze daha iyi iş birliği yaptığını iddia ediyorlar.",
        },
        {
          id: "m4",
          sender: "me",
          time: "14:36",
          text: "There's some truth in that, but nobody collaborates during a two-hour commute.",
          textTr:
            "Bunda doğruluk payı var ama iki saatlik işe gidiş geliş sırasında kimse iş birliği yapmıyor.",
        },
        {
          id: "m5",
          sender: "them",
          time: "14:37",
          text: "Fair point. What would you propose instead?",
          textTr: "Haklısın. Bunun yerine ne önerirdin?",
        },
        {
          id: "m6",
          sender: "me",
          time: "14:38",
          text: "Let each team decide which days actually need everyone in one room.",
          textTr:
            "Herkesin aynı odada olmasını gerçekten gerektiren günlere her ekip kendisi karar versin.",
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
            prompt: "Would you rather work from home or in an office?",
            promptTr: "Evden mi, ofiste mi çalışmayı yeğlersin?",
          },
          {
            id: "p2",
            prompt: "How does remote work affect friendships?",
            promptTr: "Uzaktan çalışma arkadaşlıkları nasıl etkiler?",
          },
          {
            id: "p3",
            prompt: "What distracts you when you work at home?",
            promptTr: "Evde çalışırken dikkatini ne dağıtır?",
          },
          {
            id: "p4",
            prompt: "How long is an acceptable commute?",
            promptTr: "İşe gidiş geliş için kabul edilebilir süre nedir?",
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
            prompt: "Convince your boss to allow home working.",
            promptTr: "Patronunu evden çalışmaya izin vermesi için ikna et.",
          },
          {
            id: "b2",
            prompt: "Defend the traditional office.",
            promptTr: "Geleneksel ofisi savun.",
          },
          {
            id: "b3",
            prompt: "Describe your ideal working week.",
            promptTr: "İdeal çalışma haftanı anlat.",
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
            prompt: "Can you trust workers you never see?",
            promptTr: "Hiç görmediğin çalışanlara güvenebilir misin?",
          },
          {
            id: "c2",
            prompt: "Will offices disappear?",
            promptTr: "Ofisler yok olacak mı?",
          },
          {
            id: "c3",
            prompt: "Is a four-day week realistic?",
            promptTr: "Dört günlük çalışma haftası gerçekçi mi?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Flexible working makes people happier",
          speakWhenDoneTr: "Esnek çalışma insanları daha mutlu eder.",
          words: [
            {
              answer: "flexible",
              letters: ["e", "x", "f", "b", "l", "e", "l", "i"],
            },
            { answer: "working", letters: ["r", "i", "k", "g", "n", "o", "w"] },
            { answer: "makes", letters: ["k", "s", "m", "e", "a"] },
            { answer: "people", letters: ["e", "e", "p", "o", "l", "p"] },
            { answer: "happier", letters: ["p", "i", "e", "h", "r", "a", "p"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "What would you propose instead",
          speakWhenDoneTr: "Bunun yerine ne önerirdin?",
          words: [
            { answer: "what", letters: ["h", "t", "a", "w"] },
            { answer: "would", letters: ["o", "l", "w", "u", "d"] },
            { answer: "you", letters: ["o", "u", "y"] },
            { answer: "propose", letters: ["e", "o", "o", "s", "r", "p", "p"] },
            { answer: "instead", letters: ["s", "t", "e", "d", "n", "i", "a"] },
          ],
        },
      ],
    },
  },
  {
    id: "b2-speaking-a-second-opinion",
    level: "B2",
    title: "Yanlış Teşhis",
    titleEn: "A Second Opinion",
    summaryTr: "Doktorla ayrıntılı konuşma ve ikinci görüş isteme.",
    glossary: {
      concern: "endişe",
      convinced: "ikna olmuş",
      cure: "iyileştirmek",
      ease: "hafifletmek",
      encourage: "teşvik etmek",
      recovery: "iyileşme",
      surgery: "ameliyat",
      worth: "değer",
    },
    model: {
      contactName: "Dr Grant",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "me",
          time: "12:46",
          text: "I've read your report, but I'm not convinced that surgery is necessary.",
          textTr:
            "Raporunuzu okudum ama ameliyatın gerekli olduğuna ikna olmadım.",
        },
        {
          id: "m2",
          sender: "them",
          time: "12:48",
          text: "I understand your concern. What worries you in particular?",
          textTr: "Endişenizi anlıyorum. Sizi özellikle ne kaygılandırıyor?",
        },
        {
          id: "m3",
          sender: "me",
          time: "12:49",
          text: "The recovery time, mostly. Are there any alternatives worth trying first?",
          textTr:
            "En çok iyileşme süresi. Önce denemeye değer başka seçenekler var mı?",
        },
        {
          id: "m4",
          sender: "them",
          time: "12:51",
          text: "Physiotherapy might ease the pain, although it won't cure the knee.",
          textTr:
            "Fizik tedavi ağrıyı hafifletebilir ama dizi tamamen iyileştirmez.",
        },
        {
          id: "m5",
          sender: "me",
          time: "12:53",
          text: "In that case, would you mind if I got a second opinion?",
          textTr: "O hâlde ikinci bir görüş almamın sakıncası olur mu?",
        },
        {
          id: "m6",
          sender: "them",
          time: "12:55",
          text: "Not at all. In fact, I'd encourage it.",
          textTr: "Hiç olmaz. Hatta bunu tavsiye ederim.",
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
            prompt: "Do you always trust what doctors tell you?",
            promptTr: "Doktorların söylediklerine her zaman güvenir misin?",
          },
          {
            id: "p2",
            prompt: "Do you look up your symptoms online?",
            promptTr: "Belirtilerini internette araştırır mısın?",
          },
          {
            id: "p3",
            prompt: "How good is healthcare in your country?",
            promptTr: "Ülkende sağlık hizmetleri ne kadar iyi?",
          },
          {
            id: "p4",
            prompt: "Describe a time you recovered from something.",
            promptTr: "Bir şeyden iyileştiğin bir dönemi anlat.",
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
            prompt: "Ask a doctor detailed questions about a treatment.",
            promptTr: "Bir doktora tedavi hakkında ayrıntılı sorular sor.",
          },
          {
            id: "b2",
            prompt: "Explain a health problem to a specialist.",
            promptTr: "Bir uzmana sağlık sorununu açıkla.",
          },
          {
            id: "b3",
            prompt: "Reassure a friend who is afraid of hospitals.",
            promptTr: "Hastaneden korkan bir arkadaşını rahatlat.",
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
            prompt: "Should healthcare be free for everyone?",
            promptTr: "Sağlık hizmeti herkese ücretsiz olmalı mı?",
          },
          {
            id: "c2",
            prompt: "Do people take too much medicine?",
            promptTr: "İnsanlar çok mu ilaç kullanıyor?",
          },
          {
            id: "c3",
            prompt: "Would you let a robot operate on you?",
            promptTr: "Bir robotun seni ameliyat etmesine izin verir miydin?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "I would like to get a second opinion",
          speakWhenDoneTr: "İkinci bir görüş almak istiyorum.",
          words: [
            { answer: "i", letters: ["i"] },
            { answer: "would", letters: ["d", "u", "l", "o", "w"] },
            { answer: "like", letters: ["k", "i", "e", "l"] },
            { answer: "to", letters: ["o", "t"] },
            { answer: "get", letters: ["e", "t", "g"] },
            { answer: "a", letters: ["a"] },
            { answer: "second", letters: ["o", "s", "d", "c", "n", "e"] },
            { answer: "opinion", letters: ["i", "p", "i", "o", "n", "n", "o"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Are there any alternatives worth trying",
          speakWhenDoneTr: "Denemeye değer başka seçenekler var mı?",
          words: [
            { answer: "are", letters: ["e", "r", "a"] },
            { answer: "there", letters: ["e", "r", "h", "t", "e"] },
            { answer: "any", letters: ["y", "n", "a"] },
            {
              answer: "alternatives",
              letters: [
                "i",
                "s",
                "e",
                "a",
                "t",
                "r",
                "e",
                "v",
                "l",
                "t",
                "a",
                "n",
              ],
            },
            { answer: "worth", letters: ["w", "t", "h", "r", "o"] },
            { answer: "trying", letters: ["y", "g", "n", "t", "i", "r"] },
          ],
        },
      ],
    },
  },
  {
    id: "b2-speaking-spotting-fake-news",
    level: "B2",
    title: "Sahte Haber",
    titleEn: "Spotting Fake News",
    summaryTr: "Şüpheli bir haberi sorgulama ve kaynağını araştırma.",
    glossary: {
      article: "makale",
      cures: "iyileştirir",
      funded: "finanse etti",
      noticed: "fark ettim",
      scrolled: "(ekranı) kaydırdım",
      share: "paylaşmak",
      study: "araştırma",
    },
    model: {
      contactName: "Theo",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "18:24",
          text: "Did you see that article saying chocolate cures colds?",
          textTr:
            "Çikolatanın soğuk algınlığını iyileştirdiğini söyleyen makaleyi gördün mü?",
        },
        {
          id: "m2",
          sender: "me",
          time: "18:26",
          text: "I did, and I wouldn't share it if I were you.",
          textTr: "Gördüm, yerinde olsam paylaşmazdım.",
        },
        {
          id: "m3",
          sender: "them",
          time: "18:27",
          text: "Why not? It was shared by thousands of people.",
          textTr: "Neden? Binlerce kişi paylaşmış.",
        },
        {
          id: "m4",
          sender: "me",
          time: "18:28",
          text: "That doesn't make it true. The study was paid for by a sweet company.",
          textTr:
            "Bu onu doğru yapmaz. Araştırmanın parasını bir şekerleme şirketi ödemiş.",
        },
        {
          id: "m5",
          sender: "them",
          time: "18:30",
          text: "Hmm, I hadn't noticed. How did you find that out?",
          textTr: "Hımm, fark etmemiştim. Bunu nasıl öğrendin?",
        },
        {
          id: "m6",
          sender: "me",
          time: "18:32",
          text: "I scrolled down and checked who funded it. It only takes a minute.",
          textTr:
            "Aşağı kaydırıp kimin finanse ettiğine baktım. Sadece bir dakika sürüyor.",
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
            prompt: "How do you check whether a story is true?",
            promptTr:
              "Bir haberin doğru olup olmadığını nasıl kontrol edersin?",
          },
          {
            id: "p2",
            prompt: "Have you ever believed something false?",
            promptTr: "Hiç yanlış bir şeye inandın mı?",
          },
          {
            id: "p3",
            prompt: "Why does false news spread so quickly?",
            promptTr: "Yalan haberler neden bu kadar hızlı yayılır?",
          },
          {
            id: "p4",
            prompt: "Which news sources do you trust?",
            promptTr: "Hangi haber kaynaklarına güvenirsin?",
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
            prompt: "Tell a relative that their story is false.",
            promptTr: "Bir akrabana paylaştığı haberin yanlış olduğunu söyle.",
          },
          {
            id: "b2",
            prompt: "Teach a child to question what they read.",
            promptTr: "Bir çocuğa okuduklarını sorgulamayı öğret.",
          },
          {
            id: "b3",
            prompt: "Invent a headline and explain why it is misleading.",
            promptTr: "Bir başlık uydur ve neden yanıltıcı olduğunu açıkla.",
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
            prompt: "Should social networks delete false posts?",
            promptTr: "Sosyal ağlar yanlış paylaşımları silmeli mi?",
          },
          {
            id: "c2",
            prompt: "Are photos still reliable evidence?",
            promptTr: "Fotoğraflar hâlâ güvenilir kanıt mı?",
          },
          {
            id: "c3",
            prompt: "Is it better to read several newspapers?",
            promptTr: "Birkaç gazete okumak daha mı iyi?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Always check who funded the study",
          speakWhenDoneTr:
            "Araştırmayı kimin finanse ettiğini her zaman kontrol et.",
          words: [
            { answer: "always", letters: ["l", "y", "w", "s", "a", "a"] },
            { answer: "check", letters: ["c", "e", "c", "k", "h"] },
            { answer: "who", letters: ["w", "o", "h"] },
            { answer: "funded", letters: ["d", "d", "n", "e", "u", "f"] },
            { answer: "the", letters: ["t", "e", "h"] },
            { answer: "study", letters: ["d", "s", "y", "t", "u"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Popular stories are not always true",
          speakWhenDoneTr: "Popüler haberler her zaman doğru değildir.",
          words: [
            { answer: "popular", letters: ["p", "a", "p", "r", "u", "l", "o"] },
            { answer: "stories", letters: ["t", "e", "r", "o", "s", "i", "s"] },
            { answer: "are", letters: ["a", "e", "r"] },
            { answer: "not", letters: ["o", "n", "t"] },
            { answer: "always", letters: ["s", "l", "a", "a", "w", "y"] },
            { answer: "true", letters: ["t", "e", "r", "u"] },
          ],
        },
      ],
    },
  },
  {
    id: "b2-speaking-pitching-a-business-idea",
    level: "B2",
    title: "Girişim Fikri",
    titleEn: "Pitching a Business Idea",
    summaryTr: "Bir iş fikrini yatırımcıya kısa ve ikna edici sunma.",
    glossary: {
      copying: "kopyalama",
      demand: "talep",
      frankly: "açıkçası",
      loyal: "sadık",
      predict: "öngörmek",
      product: "ürün",
      solve: "çözmek",
      suggests: "önerir",
    },
    model: {
      contactName: "Investor Neil",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "14:25",
          text: "You've got one minute. What problem does your product solve?",
          textTr: "Bir dakikanız var. Ürününüz hangi sorunu çözüyor?",
        },
        {
          id: "m2",
          sender: "me",
          time: "14:26",
          text: "Restaurants throw away tonnes of food every week because they can't predict demand.",
          textTr:
            "Restoranlar talebi öngöremedikleri için her hafta tonlarca yemek atıyor.",
        },
        {
          id: "m3",
          sender: "them",
          time: "14:28",
          text: "And how exactly do you fix that?",
          textTr: "Peki bunu tam olarak nasıl çözüyorsunuz?",
        },
        {
          id: "m4",
          sender: "me",
          time: "14:30",
          text: "Our app studies past sales, weather and local events, then suggests what to order.",
          textTr:
            "Uygulamamız geçmiş satışları, havayı ve yerel etkinlikleri inceleyip ne sipariş edileceğini öneriyor.",
        },
        {
          id: "m5",
          sender: "them",
          time: "14:31",
          text: "Interesting. What stops a bigger company from copying you?",
          textTr:
            "İlginç. Daha büyük bir şirketin sizi kopyalamasını ne engelliyor?",
        },
        {
          id: "m6",
          sender: "me",
          time: "14:32",
          text: "Nothing, frankly. But we already have forty loyal customers and real data.",
          textTr:
            "Açıkçası hiçbir şey. Ama şimdiden kırk sadık müşterimiz ve gerçek verimiz var.",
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
            prompt: "What everyday problem would you like to solve?",
            promptTr: "Hangi günlük sorunu çözmek isterdin?",
          },
          {
            id: "p2",
            prompt: "Would you ever start your own business?",
            promptTr: "Hiç kendi işini kurar mıydın?",
          },
          {
            id: "p3",
            prompt: "What makes a pitch convincing?",
            promptTr: "Bir sunumu ikna edici yapan nedir?",
          },
          {
            id: "p4",
            prompt: "Why do so many new companies fail?",
            promptTr: "Yeni şirketlerin çoğu neden başarısız olur?",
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
            prompt: "Pitch a product in one minute.",
            promptTr: "Bir ürünü bir dakikada tanıt.",
          },
          {
            id: "b2",
            prompt: "You are the investor. Ask hard questions.",
            promptTr: "Sen yatırımcısın. Zor sorular sor.",
          },
          {
            id: "b3",
            prompt: "Describe a business that you admire.",
            promptTr: "Hayran olduğun bir işletmeyi anlat.",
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
            prompt: "Is it wise to borrow money for a business?",
            promptTr: "İş kurmak için borç almak akıllıca mı?",
          },
          {
            id: "c2",
            prompt: "Would you rather have a partner or work alone?",
            promptTr: "Bir ortağın mı olsun, yalnız mı çalışırdın?",
          },
          {
            id: "c3",
            prompt: "Are good ideas or hard work more important?",
            promptTr: "İyi fikirler mi, çok çalışmak mı daha önemli?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "What problem does your product solve",
          speakWhenDoneTr: "Ürününüz hangi sorunu çözüyor?",
          words: [
            { answer: "what", letters: ["w", "a", "h", "t"] },
            { answer: "problem", letters: ["b", "p", "o", "m", "r", "l", "e"] },
            { answer: "does", letters: ["s", "d", "e", "o"] },
            { answer: "your", letters: ["o", "r", "u", "y"] },
            { answer: "product", letters: ["u", "c", "d", "t", "o", "r", "p"] },
            { answer: "solve", letters: ["s", "o", "v", "l", "e"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "We already have forty loyal customers",
          speakWhenDoneTr: "Şimdiden kırk sadık müşterimiz var.",
          words: [
            { answer: "we", letters: ["e", "w"] },
            { answer: "already", letters: ["d", "a", "a", "y", "l", "e", "r"] },
            { answer: "have", letters: ["a", "e", "v", "h"] },
            { answer: "forty", letters: ["r", "o", "t", "f", "y"] },
            { answer: "loyal", letters: ["l", "l", "o", "a", "y"] },
            {
              answer: "customers",
              letters: ["u", "s", "e", "o", "m", "s", "t", "c", "r"],
            },
          ],
        },
      ],
    },
  },
  {
    id: "b2-speaking-lost-in-translation",
    level: "B2",
    title: "Kültürler Arası Yanlış Anlama",
    titleEn: "Lost in Translation",
    summaryTr: "Farklı iletişim tarzlarından doğan yanlış anlaşılmalar.",
    glossary: {
      client: "müşteri",
      direct: "doğrudan",
      disappointed: "hayal kırıklığına uğramış",
      polite: "kibar",
      praise: "övgü",
      specific: "belirli",
      unsaid: "söylenmemiş",
    },
    model: {
      contactName: "Kenji",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "18:52",
          text: "Our German client said my plan was not bad. I was so disappointed.",
          textTr:
            "Alman müşterimiz planım için fena değil dedi. Çok hayal kırıklığına uğradım.",
        },
        {
          id: "m2",
          sender: "me",
          time: "18:54",
          text: "Hold on, that might have been high praise coming from him!",
          textTr: "Dur bir dakika, ondan geliyorsa bu büyük bir övgü olabilir!",
        },
        {
          id: "m3",
          sender: "them",
          time: "18:56",
          text: "Seriously? Where I come from, you'd only say that to be polite.",
          textTr:
            "Ciddi misin? Benim geldiğim yerde bunu sadece kibarlık olsun diye söylersin.",
        },
        {
          id: "m4",
          sender: "me",
          time: "18:57",
          text: "Some cultures are more direct, while others leave things unsaid.",
          textTr:
            "Bazı kültürler daha doğrudandır, bazıları ise bir şeyleri söylenmeden bırakır.",
        },
        {
          id: "m5",
          sender: "them",
          time: "18:58",
          text: "So how do I find out what he really thinks?",
          textTr: "Peki gerçekte ne düşündüğünü nasıl öğreneceğim?",
        },
        {
          id: "m6",
          sender: "me",
          time: "18:59",
          text: "Just ask him which parts he would change. Specific questions usually work.",
          textTr:
            "Hangi kısımları değiştireceğini sor. Belirli sorular genelde işe yarar.",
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
            prompt: "Are people direct or indirect in your culture?",
            promptTr: "Kültüründe insanlar doğrudan mı, dolaylı mı konuşur?",
          },
          {
            id: "p2",
            prompt: "Describe a misunderstanding you have had.",
            promptTr: "Yaşadığın bir yanlış anlaşılmayı anlat.",
          },
          {
            id: "p3",
            prompt: "How do people show disagreement in your country?",
            promptTr: "Ülkende insanlar karşı olduklarını nasıl gösterir?",
          },
          {
            id: "p4",
            prompt: "Which gestures can cause confusion abroad?",
            promptTr: "Yurt dışında hangi jestler kafa karıştırabilir?",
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
            prompt: "Give honest feedback without hurting someone.",
            promptTr: "Kimseyi kırmadan dürüst geri bildirim ver.",
          },
          {
            id: "b2",
            prompt: "Explain an expression that cannot be translated.",
            promptTr: "Çevrilemeyen bir deyimi açıkla.",
          },
          {
            id: "b3",
            prompt: "Advise a colleague who will work in your country.",
            promptTr: "Ülkende çalışacak bir meslektaşına tavsiye ver.",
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
            prompt: "Do you prefer people to be blunt?",
            promptTr: "İnsanların açık sözlü olmasını mı tercih edersin?",
          },
          {
            id: "c2",
            prompt: "Can humour cross cultures?",
            promptTr: "Mizah kültürleri aşabilir mi?",
          },
          {
            id: "c3",
            prompt: "Is silence ever a good answer?",
            promptTr: "Sessizlik iyi bir cevap olabilir mi?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Specific questions usually work better",
          speakWhenDoneTr: "Belirli sorular genelde daha çok işe yarar.",
          words: [
            {
              answer: "specific",
              letters: ["e", "s", "c", "f", "c", "i", "p", "i"],
            },
            {
              answer: "questions",
              letters: ["o", "e", "t", "s", "s", "q", "u", "i", "n"],
            },
            { answer: "usually", letters: ["u", "l", "a", "y", "l", "s", "u"] },
            { answer: "work", letters: ["o", "r", "w", "k"] },
            { answer: "better", letters: ["e", "t", "r", "e", "t", "b"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Some cultures are more direct than others",
          speakWhenDoneTr: "Bazı kültürler diğerlerinden daha doğrudandır.",
          words: [
            { answer: "some", letters: ["s", "e", "o", "m"] },
            {
              answer: "cultures",
              letters: ["s", "u", "u", "l", "c", "e", "t", "r"],
            },
            { answer: "are", letters: ["e", "a", "r"] },
            { answer: "more", letters: ["r", "o", "e", "m"] },
            { answer: "direct", letters: ["r", "i", "c", "e", "d", "t"] },
            { answer: "than", letters: ["n", "t", "a", "h"] },
            { answer: "others", letters: ["o", "e", "s", "r", "h", "t"] },
          ],
        },
      ],
    },
  },
  {
    id: "b2-speaking-rocky-goes-viral",
    level: "B2",
    title: "Rocky Ünlü Oluyor",
    titleEn: "Rocky Goes Viral",
    summaryTr:
      "Beklenmedik internet şöhreti ve sınırlar üzerine esprili sohbet.",
    glossary: {
      flattered: "gururu okşanmış",
      least: "(at least) en azından",
      offered: "teklif etti",
      posted: "paylaştım",
      sponsor: "sponsor olmak",
      turning: "(turning into) dönüştürme",
      views: "görüntülenme",
    },
    model: {
      contactName: "Ömer",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "14:20",
          text: "Nisa, your video of Rocky opening the fridge has two million views!",
          textTr:
            "Nisa, Rocky'nin buzdolabını açtığı videon iki milyon kez izlenmiş!",
        },
        {
          id: "m2",
          sender: "me",
          time: "14:21",
          text: "Two million? I only posted it so my grandmother could see it!",
          textTr:
            "İki milyon mu? Ben onu sadece büyükannem görsün diye paylaşmıştım!",
        },
        {
          id: "m3",
          sender: "them",
          time: "14:22",
          text: "A pet food company has even offered to sponsor him.",
          textTr:
            "Bir evcil hayvan maması şirketi ona sponsor olmayı bile teklif etmiş.",
        },
        {
          id: "m4",
          sender: "me",
          time: "14:24",
          text: "I'm flattered, but I'm not turning my cat into a business.",
          textTr: "Gururum okşandı ama kedimi bir işe dönüştürmeyeceğim.",
        },
        {
          id: "m5",
          sender: "them",
          time: "14:25",
          text: "You could at least accept a year of free fish.",
          textTr: "En azından bir yıllık bedava balığı kabul edebilirsin.",
        },
        {
          id: "m6",
          sender: "me",
          time: "14:27",
          text: "Well, now you're speaking Rocky's language!",
          textTr: "İşte şimdi Rocky'nin dilinden konuşuyorsun!",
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
            prompt: "Would you like to be famous online?",
            promptTr: "İnternette ünlü olmak ister miydin?",
          },
          {
            id: "p2",
            prompt: "Why are animal videos so popular?",
            promptTr: "Hayvan videoları neden bu kadar popüler?",
          },
          {
            id: "p3",
            prompt: "What is the downside of sudden fame?",
            promptTr: "Ani şöhretin olumsuz yanı nedir?",
          },
          {
            id: "p4",
            prompt: "What do you post online, and what do you keep private?",
            promptTr: "İnternette neleri paylaşır, neleri gizli tutarsın?",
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
            prompt: "Turn down a tempting offer politely.",
            promptTr: "Cazip bir teklifi kibarca geri çevir.",
          },
          {
            id: "b2",
            prompt: "Describe a video that made you laugh.",
            promptTr: "Seni güldüren bir videoyu anlat.",
          },
          {
            id: "b3",
            prompt: "Give advice to someone who has become famous overnight.",
            promptTr: "Bir gecede ünlü olan birine tavsiye ver.",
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
            prompt: "Is it fair to earn money from pets?",
            promptTr: "Evcil hayvanlardan para kazanmak doğru mu?",
          },
          {
            id: "c2",
            prompt: "Should parents post photos of their children?",
            promptTr: "Ebeveynler çocuklarının fotoğraflarını paylaşmalı mı?",
          },
          {
            id: "c3",
            prompt: "Do influencers have a real job?",
            promptTr: "Fenomenlik gerçek bir iş mi?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "I only posted it for my grandmother",
          speakWhenDoneTr: "Onu sadece büyükannem için paylaştım.",
          words: [
            { answer: "i", letters: ["i"] },
            { answer: "only", letters: ["y", "l", "n", "o"] },
            { answer: "posted", letters: ["e", "o", "p", "d", "t", "s"] },
            { answer: "it", letters: ["t", "i"] },
            { answer: "for", letters: ["o", "r", "f"] },
            { answer: "my", letters: ["y", "m"] },
            {
              answer: "grandmother",
              letters: ["r", "g", "o", "a", "m", "h", "d", "e", "n", "r", "t"],
            },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Sudden fame is not always a blessing",
          speakWhenDoneTr: "Ani şöhret her zaman bir nimet değildir.",
          words: [
            { answer: "sudden", letters: ["u", "d", "e", "s", "n", "d"] },
            { answer: "fame", letters: ["f", "e", "a", "m"] },
            { answer: "is", letters: ["s", "i"] },
            { answer: "not", letters: ["n", "t", "o"] },
            { answer: "always", letters: ["a", "l", "y", "w", "s", "a"] },
            { answer: "a", letters: ["a"] },
            {
              answer: "blessing",
              letters: ["s", "i", "l", "n", "s", "b", "e", "g"],
            },
          ],
        },
      ],
    },
  },
  {
    id: "b2-speaking-standing-up-to-a-landlord",
    level: "B2",
    title: "Ev Sahibiyle Anlaşmazlık",
    titleEn: "Standing Up to a Landlord",
    summaryTr: "Haklarını bilerek ev sahibiyle görüşme.",
    glossary: {
      accordingly: "buna göre",
      booked: "(fully booked) tamamen dolu",
      contract: "sözleşme",
      despite: "-e rağmen",
      meantime: "(in the meantime) bu arada",
      provide: "sağlamak",
      repeated: "tekrarlanan",
      respect: "saygı",
    },
    model: {
      contactName: "Mr Doyle",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "me",
          time: "17:28",
          text: "The heating has been broken for three weeks, despite my repeated messages.",
          textTr: "Defalarca mesaj atmama rağmen ısıtma üç haftadır bozuk.",
        },
        {
          id: "m2",
          sender: "them",
          time: "17:29",
          text: "I know, but the repair company is fully booked.",
          textTr: "Biliyorum ama tamir şirketinin hiç boş randevusu yok.",
        },
        {
          id: "m3",
          sender: "me",
          time: "17:31",
          text: "With respect, that isn't my responsibility. The contract says seven days.",
          textTr:
            "Saygısızlık etmek istemem ama bu benim sorumluluğum değil. Sözleşmede yedi gün yazıyor.",
        },
        {
          id: "m4",
          sender: "them",
          time: "17:32",
          text: "What do you expect me to do in the meantime?",
          textTr: "Bu arada ne yapmamı bekliyorsunuz?",
        },
        {
          id: "m5",
          sender: "me",
          time: "17:34",
          text: "Provide electric heaters and reduce this month's rent accordingly.",
          textTr:
            "Elektrikli ısıtıcı sağlamanızı ve bu ayın kirasını buna göre düşürmenizi.",
        },
        {
          id: "m6",
          sender: "them",
          time: "17:35",
          text: "All right. I'll bring two heaters over tonight.",
          textTr: "Peki. Bu akşam iki ısıtıcı getiririm.",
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
            prompt: "Have you ever had a dispute with a landlord or company?",
            promptTr:
              "Ev sahibiyle veya bir şirketle hiç anlaşmazlık yaşadın mı?",
          },
          {
            id: "p2",
            prompt: "Do you read contracts carefully?",
            promptTr: "Sözleşmeleri dikkatlice okur musun?",
          },
          {
            id: "p3",
            prompt: "Why are rents rising in many cities?",
            promptTr: "Birçok şehirde kiralar neden yükseliyor?",
          },
          {
            id: "p4",
            prompt: "Is it better to rent or to buy a home?",
            promptTr: "Ev kiralamak mı, satın almak mı daha iyi?",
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
            prompt: "Complain firmly but politely about a repair.",
            promptTr:
              "Bir tamir konusunda kararlı ama kibar biçimde şikâyet et.",
          },
          {
            id: "b2",
            prompt: "You are the landlord. Defend yourself.",
            promptTr: "Sen ev sahibisin. Kendini savun.",
          },
          {
            id: "b3",
            prompt: "Explain the rules of a flat to a new tenant.",
            promptTr: "Yeni kiracıya dairenin kurallarını açıkla.",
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
            prompt: "Should governments limit rents?",
            promptTr: "Devletler kiraları sınırlamalı mı?",
          },
          {
            id: "c2",
            prompt: "How do you stay polite when you are angry?",
            promptTr: "Kızgınken nasıl kibar kalırsın?",
          },
          {
            id: "c3",
            prompt: "Would you live with strangers to save money?",
            promptTr: "Para biriktirmek için yabancılarla yaşar mıydın?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "The heating has been broken for weeks",
          speakWhenDoneTr: "Isıtma haftalardır bozuk.",
          words: [
            { answer: "the", letters: ["e", "t", "h"] },
            { answer: "heating", letters: ["e", "h", "g", "t", "i", "n", "a"] },
            { answer: "has", letters: ["s", "a", "h"] },
            { answer: "been", letters: ["n", "e", "e", "b"] },
            { answer: "broken", letters: ["o", "r", "k", "e", "n", "b"] },
            { answer: "for", letters: ["o", "f", "r"] },
            { answer: "weeks", letters: ["k", "e", "w", "s", "e"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Always read the contract carefully",
          speakWhenDoneTr: "Sözleşmeyi her zaman dikkatlice oku.",
          words: [
            { answer: "always", letters: ["w", "y", "l", "a", "a", "s"] },
            { answer: "read", letters: ["d", "a", "r", "e"] },
            { answer: "the", letters: ["h", "e", "t"] },
            {
              answer: "contract",
              letters: ["c", "a", "r", "n", "c", "t", "o", "t"],
            },
            {
              answer: "carefully",
              letters: ["c", "r", "y", "f", "l", "l", "u", "e", "a"],
            },
          ],
        },
      ],
    },
  },
  {
    id: "b2-speaking-taking-a-year-off",
    level: "B2",
    title: "Gap Year",
    titleEn: "Taking a Year Off",
    summaryTr: "Üniversite öncesi bir yıl ara verme kararını savunma.",
    glossary: {
      actually: "gerçekte",
      admit: "itiraf etmek",
      behind: "(fall behind) geride kalmak",
      convince: "ikna etmek",
      rather: "(I'd rather) yeğlerim",
    },
    model: {
      contactName: "Uncle Martin",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "08:44",
          text: "A whole year off? Won't you fall behind your friends?",
          textTr: "Koca bir yıl ara mı? Arkadaşlarının gerisinde kalmaz mısın?",
        },
        {
          id: "m2",
          sender: "me",
          time: "08:45",
          text: "I don't see it as a race. I'd rather start university knowing what I want.",
          textTr:
            "Bunu bir yarış olarak görmüyorum. Üniversiteye ne istediğimi bilerek başlamayı yeğlerim.",
        },
        {
          id: "m3",
          sender: "them",
          time: "08:47",
          text: "Fair enough, but what will you actually do all year?",
          textTr: "Haklısın ama bütün yıl gerçekte ne yapacaksın?",
        },
        {
          id: "m4",
          sender: "me",
          time: "08:48",
          text: "I'll work until spring, and then teach swimming in Portugal.",
          textTr:
            "Bahara kadar çalışacağım, sonra Portekiz'de yüzme öğreteceğim.",
        },
        {
          id: "m5",
          sender: "them",
          time: "08:50",
          text: "I must admit, that sounds better planned than I expected.",
          textTr:
            "İtiraf etmeliyim ki beklediğimden daha iyi planlanmış görünüyor.",
        },
        {
          id: "m6",
          sender: "me",
          time: "08:52",
          text: "Does that mean you'll help me convince Mum?",
          textTr: "Yani annemi ikna etmeme yardım edecek misin?",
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
            prompt: "Would you take a year off if you could?",
            promptTr: "Yapabilsen bir yıl ara verir miydin?",
          },
          {
            id: "p2",
            prompt: "What do people learn outside school?",
            promptTr: "İnsanlar okul dışında ne öğrenir?",
          },
          {
            id: "p3",
            prompt: "Were you sure about your future at eighteen?",
            promptTr: "On sekiz yaşında geleceğinden emin miydin?",
          },
          {
            id: "p4",
            prompt: "What would you do with a free year?",
            promptTr: "Boş bir yılda ne yapardın?",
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
            prompt: "Convince your parents to accept a risky plan.",
            promptTr: "Aileni riskli bir planı kabul etmeye ikna et.",
          },
          {
            id: "b2",
            prompt: "Advise a student who cannot choose a subject.",
            promptTr: "Bölüm seçemeyen bir öğrenciye tavsiye ver.",
          },
          {
            id: "b3",
            prompt: "Describe a decision that changed your life.",
            promptTr: "Hayatını değiştiren bir kararı anlat.",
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
            prompt: "Is a university degree still necessary?",
            promptTr: "Üniversite diploması hâlâ gerekli mi?",
          },
          {
            id: "c2",
            prompt: "Is life a race?",
            promptTr: "Hayat bir yarış mıdır?",
          },
          {
            id: "c3",
            prompt: "Do young people feel too much pressure?",
            promptTr: "Gençler çok mu baskı hissediyor?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "I do not see life as a race",
          speakWhenDoneTr: "Hayatı bir yarış olarak görmüyorum.",
          words: [
            { answer: "i", letters: ["i"] },
            { answer: "do", letters: ["o", "d"] },
            { answer: "not", letters: ["o", "t", "n"] },
            { answer: "see", letters: ["e", "s", "e"] },
            { answer: "life", letters: ["f", "l", "e", "i"] },
            { answer: "as", letters: ["s", "a"] },
            { answer: "a", letters: ["a"] },
            { answer: "race", letters: ["e", "a", "r", "c"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "It was better planned than I expected",
          speakWhenDoneTr: "Beklediğimden daha iyi planlanmıştı.",
          words: [
            { answer: "it", letters: ["t", "i"] },
            { answer: "was", letters: ["s", "a", "w"] },
            { answer: "better", letters: ["e", "t", "b", "e", "t", "r"] },
            { answer: "planned", letters: ["e", "d", "l", "p", "n", "n", "a"] },
            { answer: "than", letters: ["h", "t", "n", "a"] },
            { answer: "i", letters: ["i"] },
            {
              answer: "expected",
              letters: ["p", "t", "e", "c", "x", "e", "d", "e"],
            },
          ],
        },
      ],
    },
  },
  {
    id: "b2-speaking-caught-in-the-middle",
    level: "B2",
    title: "Tarafsız Kalmak",
    titleEn: "Caught in the Middle",
    summaryTr: "İki arkadaş arasında kalma ve sağduyulu davranma.",
    glossary: {
      admit: "kabul etmek",
      fault: "hata, suç",
      line: "(out of line) haddini aşan",
      mean: "kastetmek",
      sides: "(take sides) taraf tutmak",
    },
    model: {
      contactName: "Tolga",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "11:30",
          text: "You have to admit that Selin was completely out of line.",
          textTr: "Selin'in tamamen haddini aştığını kabul etmelisin.",
        },
        {
          id: "m2",
          sender: "me",
          time: "11:32",
          text: "I wasn't there, so I'd rather not take sides.",
          textTr: "Ben orada değildim, o yüzden taraf tutmamayı yeğlerim.",
        },
        {
          id: "m3",
          sender: "them",
          time: "11:33",
          text: "But you know what she's like!",
          textTr: "Ama onun nasıl biri olduğunu biliyorsun!",
        },
        {
          id: "m4",
          sender: "me",
          time: "11:35",
          text: "I also know what you're like when you're tired.",
          textTr: "Yorgunken senin nasıl olduğunu da biliyorum.",
        },
        {
          id: "m5",
          sender: "them",
          time: "11:36",
          text: "Ouch. So you think it was my fault?",
          textTr: "Ah. Yani benim hatam mıydı diyorsun?",
        },
        {
          id: "m6",
          sender: "me",
          time: "11:37",
          text: "I think you both said things you didn't mean. Why don't you call her?",
          textTr:
            "Bence ikiniz de kastetmediğiniz şeyler söylediniz. Neden onu aramıyorsun?",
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
            prompt: "Have you ever been caught between two friends?",
            promptTr: "Hiç iki arkadaşının arasında kaldın mı?",
          },
          {
            id: "p2",
            prompt: "Is it possible to stay completely neutral?",
            promptTr: "Tamamen tarafsız kalmak mümkün mü?",
          },
          {
            id: "p3",
            prompt: "Who do you turn to for advice?",
            promptTr: "Tavsiye için kime başvurursun?",
          },
          {
            id: "p4",
            prompt: "How do you calm an angry friend?",
            promptTr: "Kızgın bir arkadaşını nasıl sakinleştirirsin?",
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
            prompt: "Refuse to take sides in an argument.",
            promptTr: "Bir tartışmada taraf tutmayı reddet.",
          },
          {
            id: "b2",
            prompt: "Tell a friend that they were wrong.",
            promptTr: "Bir arkadaşına haksız olduğunu söyle.",
          },
          {
            id: "b3",
            prompt: "Help two colleagues solve a conflict.",
            promptTr: "İki meslektaşının anlaşmazlığı çözmesine yardım et.",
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
            prompt: "Should friends always support each other?",
            promptTr: "Arkadaşlar birbirini her zaman desteklemeli mi?",
          },
          {
            id: "c2",
            prompt: "Do you hold grudges?",
            promptTr: "Kin tutar mısın?",
          },
          {
            id: "c3",
            prompt: "Is gossip always harmful?",
            promptTr: "Dedikodu her zaman zararlı mıdır?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "I would rather not take sides",
          speakWhenDoneTr: "Taraf tutmamayı yeğlerim.",
          words: [
            { answer: "i", letters: ["i"] },
            { answer: "would", letters: ["w", "o", "l", "d", "u"] },
            { answer: "rather", letters: ["r", "e", "h", "a", "r", "t"] },
            { answer: "not", letters: ["o", "n", "t"] },
            { answer: "take", letters: ["a", "e", "k", "t"] },
            { answer: "sides", letters: ["s", "s", "i", "e", "d"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "You both said things you did not mean",
          speakWhenDoneTr: "İkiniz de kastetmediğiniz şeyler söylediniz.",
          words: [
            { answer: "you", letters: ["o", "y", "u"] },
            { answer: "both", letters: ["t", "o", "h", "b"] },
            { answer: "said", letters: ["d", "i", "s", "a"] },
            { answer: "things", letters: ["t", "h", "n", "g", "s", "i"] },
            { answer: "you", letters: ["u", "o", "y"] },
            { answer: "did", letters: ["d", "d", "i"] },
            { answer: "not", letters: ["n", "t", "o"] },
            { answer: "mean", letters: ["n", "m", "e", "a"] },
          ],
        },
      ],
    },
  },
  {
    id: "b2-speaking-questions-after-a-talk",
    level: "B2",
    title: "Panelde Soru Cevap",
    titleEn: "Questions After a Talk",
    summaryTr: "Sunum sonrası zor soruları yanıtlama.",
    glossary: {
      benefit: "fayda",
      climate: "iklim",
      coal: "kömür",
      crucial: "çok önemli",
      depends: "(depends on) -e bağlı",
      expand: "(expand on) ayrıntılandırmak",
      harmful: "zararlı",
    },
    model: {
      contactName: "Moderator Ian",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "12:36",
          text: "We have a question from the back. Do electric cars really help the climate?",
          textTr:
            "Arkadan bir soru var. Elektrikli arabalar iklime gerçekten yardımcı oluyor mu?",
        },
        {
          id: "m2",
          sender: "me",
          time: "12:38",
          text: "That's a great question. The short answer is yes, but it depends on the electricity.",
          textTr: "Harika bir soru. Kısa cevap evet ama bu elektriğe bağlı.",
        },
        {
          id: "m3",
          sender: "them",
          time: "12:39",
          text: "Could you expand on that a little?",
          textTr: "Bunu biraz açar mısınız?",
        },
        {
          id: "m4",
          sender: "me",
          time: "12:41",
          text: "If your electricity comes from coal, the benefit is much smaller.",
          textTr: "Elektriğiniz kömürden geliyorsa fayda çok daha küçük olur.",
        },
        {
          id: "m5",
          sender: "them",
          time: "12:43",
          text: "And what about the batteries? Aren't they harmful to produce?",
          textTr: "Peki ya bataryalar? Üretilmeleri zararlı değil mi?",
        },
        {
          id: "m6",
          sender: "me",
          time: "12:45",
          text: "They are, which is why recycling them is so crucial.",
          textTr: "Zararlı, bu yüzden geri dönüştürülmeleri çok önemli.",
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
            prompt: "How do you feel about speaking in public?",
            promptTr: "Topluluk önünde konuşmak konusunda ne hissedersin?",
          },
          {
            id: "p2",
            prompt: "What do you do when you don't know the answer?",
            promptTr: "Cevabı bilmediğinde ne yaparsın?",
          },
          {
            id: "p3",
            prompt: "Describe the best talk you have heard.",
            promptTr: "Dinlediğin en iyi konuşmayı anlat.",
          },
          {
            id: "p4",
            prompt: "Which topic could you talk about for an hour?",
            promptTr: "Hangi konuda bir saat konuşabilirsin?",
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
            prompt: "Give a short talk about a subject you know well.",
            promptTr: "İyi bildiğin bir konuda kısa bir konuşma yap.",
          },
          {
            id: "b2",
            prompt: "Answer a difficult question calmly.",
            promptTr: "Zor bir soruyu sakince yanıtla.",
          },
          {
            id: "b3",
            prompt: "Say politely that you don't know something.",
            promptTr: "Bir şeyi bilmediğini kibarca söyle.",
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
            prompt: "Would you buy an electric car?",
            promptTr: "Elektrikli araba alır mıydın?",
          },
          {
            id: "c2",
            prompt: "Who should pay for clean energy?",
            promptTr: "Temiz enerjinin parasını kim ödemeli?",
          },
          {
            id: "c3",
            prompt: "Are experts trusted enough today?",
            promptTr: "Bugün uzmanlara yeterince güveniliyor mu?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Could you expand on that a little",
          speakWhenDoneTr: "Bunu biraz açar mısınız?",
          words: [
            { answer: "could", letters: ["l", "c", "o", "d", "u"] },
            { answer: "you", letters: ["u", "o", "y"] },
            { answer: "expand", letters: ["e", "n", "p", "d", "a", "x"] },
            { answer: "on", letters: ["n", "o"] },
            { answer: "that", letters: ["h", "t", "a", "t"] },
            { answer: "a", letters: ["a"] },
            { answer: "little", letters: ["t", "l", "i", "l", "e", "t"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "The short answer is yes but it depends",
          speakWhenDoneTr: "Kısa cevap evet ama duruma bağlı.",
          words: [
            { answer: "the", letters: ["e", "t", "h"] },
            { answer: "short", letters: ["o", "h", "r", "t", "s"] },
            { answer: "answer", letters: ["r", "e", "w", "s", "a", "n"] },
            { answer: "is", letters: ["s", "i"] },
            { answer: "yes", letters: ["e", "y", "s"] },
            { answer: "but", letters: ["u", "b", "t"] },
            { answer: "it", letters: ["t", "i"] },
            { answer: "depends", letters: ["p", "d", "d", "n", "e", "s", "e"] },
          ],
        },
      ],
    },
  },
  {
    id: "b2-speaking-a-suspicious-phone-call",
    level: "B2",
    title: "Dolandırıcılık Şüphesi",
    titleEn: "A Suspicious Phone Call",
    summaryTr: "Telefon dolandırıcılığını fark edip karşı koyma.",
    glossary: {
      account: "hesap",
      activity: "hareket",
      blocked: "bloke",
      branch: "şube",
      hang: "(hang up) telefonu kapatmak",
      immediately: "hemen",
      official: "resmî",
      unusual: "olağan dışı",
    },
    model: {
      contactName: "Unknown Caller",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "18:31",
          text: "Good morning. I'm calling from your bank about unusual activity on your account.",
          textTr:
            "Günaydın. Hesabınızdaki olağan dışı bir hareketle ilgili bankanızdan arıyorum.",
        },
        {
          id: "m2",
          sender: "me",
          time: "18:32",
          text: "I see. What kind of activity exactly?",
          textTr: "Anlıyorum. Tam olarak ne tür bir hareket?",
        },
        {
          id: "m3",
          sender: "them",
          time: "18:33",
          text: "To protect your money, I'll need your password immediately.",
          textTr: "Paranızı korumak için şifrenize hemen ihtiyacım var.",
        },
        {
          id: "m4",
          sender: "me",
          time: "18:34",
          text: "My bank would never ask for that. Which branch are you calling from?",
          textTr: "Bankam bunu asla istemez. Hangi şubeden arıyorsunuz?",
        },
        {
          id: "m5",
          sender: "them",
          time: "18:36",
          text: "There's no time for that. Your account will be blocked in minutes!",
          textTr: "Buna zaman yok. Hesabınız dakikalar içinde bloke edilecek!",
        },
        {
          id: "m6",
          sender: "me",
          time: "18:38",
          text: "Then I'll hang up and ring the official number myself. Goodbye.",
          textTr:
            "O hâlde telefonu kapatıp resmî numarayı kendim arayacağım. Hoşça kalın.",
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
            prompt: "Have you ever received a suspicious call or email?",
            promptTr: "Hiç şüpheli bir arama veya e-posta aldın mı?",
          },
          {
            id: "p2",
            prompt: "How do you protect your passwords?",
            promptTr: "Şifrelerini nasıl korursun?",
          },
          {
            id: "p3",
            prompt: "Why do intelligent people fall for scams?",
            promptTr: "Zeki insanlar neden dolandırıcılara kanar?",
          },
          {
            id: "p4",
            prompt: "What information should you never share?",
            promptTr: "Hangi bilgileri asla paylaşmamalısın?",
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
            prompt: "Warn an elderly relative about scams.",
            promptTr: "Yaşlı bir akrabanı dolandırıcılara karşı uyar.",
          },
          {
            id: "b2",
            prompt: "Report a scam to your bank.",
            promptTr: "Bir dolandırıcılığı bankana bildir.",
          },
          {
            id: "b3",
            prompt: "End an unwanted sales call politely.",
            promptTr: "İstenmeyen bir satış aramasını kibarca bitir.",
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
            prompt: "Is online banking safe?",
            promptTr: "İnternet bankacılığı güvenli mi?",
          },
          {
            id: "c2",
            prompt: "Should schools teach digital safety?",
            promptTr: "Okullar dijital güvenliği öğretmeli mi?",
          },
          {
            id: "c3",
            prompt: "Do you answer calls from unknown numbers?",
            promptTr: "Bilinmeyen numaralardan gelen aramaları açar mısın?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "My bank would never ask for my password",
          speakWhenDoneTr: "Bankam asla şifremi istemez.",
          words: [
            { answer: "my", letters: ["y", "m"] },
            { answer: "bank", letters: ["a", "n", "b", "k"] },
            { answer: "would", letters: ["o", "w", "l", "d", "u"] },
            { answer: "never", letters: ["e", "r", "v", "e", "n"] },
            { answer: "ask", letters: ["s", "k", "a"] },
            { answer: "for", letters: ["r", "o", "f"] },
            { answer: "my", letters: ["y", "m"] },
            {
              answer: "password",
              letters: ["w", "p", "a", "r", "d", "s", "s", "o"],
            },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "I will ring the official number myself",
          speakWhenDoneTr: "Resmî numarayı kendim arayacağım.",
          words: [
            { answer: "i", letters: ["i"] },
            { answer: "will", letters: ["l", "i", "w", "l"] },
            { answer: "ring", letters: ["g", "i", "r", "n"] },
            { answer: "the", letters: ["t", "e", "h"] },
            {
              answer: "official",
              letters: ["f", "i", "i", "o", "c", "l", "a", "f"],
            },
            { answer: "number", letters: ["n", "u", "m", "r", "e", "b"] },
            { answer: "myself", letters: ["y", "s", "e", "f", "m", "l"] },
          ],
        },
      ],
    },
  },
  {
    id: "b2-speaking-running-on-empty",
    level: "B2",
    title: "Tükenmişlik",
    titleEn: "Running on Empty",
    summaryTr: "Aşırı çalışma ve sınır koyma üzerine samimi sohbet.",
    glossary: {
      allowed: "izinli",
      block: "ayırmak, kapatmak",
      cancelled: "iptal etti",
      exhausted: "bitkin",
      piles: "(piles up) birikir",
      proper: "doğru düzgün",
      switch: "(switch off) kafasını boşaltmak",
    },
    model: {
      contactName: "Dominic",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "12:03",
          text: "You've cancelled on me three times this month. Are you all right?",
          textTr: "Bu ay buluşmamızı üç kez iptal ettin. İyi misin?",
        },
        {
          id: "m2",
          sender: "me",
          time: "12:04",
          text: "Honestly, no. I'm exhausted, and I can't seem to switch off.",
          textTr:
            "Açıkçası hayır. Bitkinim ve bir türlü kafamı boşaltamıyorum.",
        },
        {
          id: "m3",
          sender: "them",
          time: "12:06",
          text: "When was the last time you took a proper break?",
          textTr: "En son ne zaman doğru düzgün mola verdin?",
        },
        {
          id: "m4",
          sender: "me",
          time: "12:08",
          text: "I can't even remember. If I stop, the work simply piles up.",
          textTr: "Hatırlamıyorum bile. Durursam işler birikiyor.",
        },
        {
          id: "m5",
          sender: "them",
          time: "12:09",
          text: "It will pile up anyway. You're allowed to say no, you know.",
          textTr: "Zaten birikecek. Hayır demeye hakkın var, biliyorsun.",
        },
        {
          id: "m6",
          sender: "me",
          time: "12:10",
          text: "You're right. I'll block next Friday and leave my laptop at home.",
          textTr:
            "Haklısın. Gelecek cumayı boş bırakıp dizüstü bilgisayarımı evde bırakacağım.",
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
            prompt: "How do you recognise that you are stressed?",
            promptTr: "Stresli olduğunu nasıl anlarsın?",
          },
          {
            id: "p2",
            prompt: "How do you switch off after work?",
            promptTr: "İşten sonra kafanı nasıl boşaltırsın?",
          },
          {
            id: "p3",
            prompt: "Do you find it hard to say no?",
            promptTr: "Hayır demek sana zor gelir mi?",
          },
          {
            id: "p4",
            prompt: "Describe your ideal day off.",
            promptTr: "İdeal izin gününü anlat.",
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
            prompt: "Encourage an overworked friend to rest.",
            promptTr: "Çok çalışan bir arkadaşını dinlenmeye teşvik et.",
          },
          {
            id: "b2",
            prompt: "Tell your boss that you have too much work.",
            promptTr: "Patronuna çok fazla işin olduğunu söyle.",
          },
          {
            id: "b3",
            prompt: "Set clear limits with a demanding client.",
            promptTr: "Talepkâr bir müşteriye net sınırlar koy.",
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
            prompt: "Is being busy a sign of success?",
            promptTr: "Meşgul olmak başarı göstergesi mi?",
          },
          {
            id: "c2",
            prompt: "Should work emails be banned at night?",
            promptTr: "Geceleri iş e-postaları yasaklanmalı mı?",
          },
          {
            id: "c3",
            prompt: "Do you feel guilty when you rest?",
            promptTr: "Dinlenirken suçluluk duyar mısın?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "You are allowed to say no",
          speakWhenDoneTr: "Hayır demeye hakkın var.",
          words: [
            { answer: "you", letters: ["o", "u", "y"] },
            { answer: "are", letters: ["e", "a", "r"] },
            { answer: "allowed", letters: ["l", "l", "w", "d", "e", "o", "a"] },
            { answer: "to", letters: ["o", "t"] },
            { answer: "say", letters: ["y", "s", "a"] },
            { answer: "no", letters: ["o", "n"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "I can not seem to switch off",
          speakWhenDoneTr: "Bir türlü kafamı boşaltamıyorum.",
          words: [
            { answer: "i", letters: ["i"] },
            { answer: "can", letters: ["a", "n", "c"] },
            { answer: "not", letters: ["t", "n", "o"] },
            { answer: "seem", letters: ["e", "s", "m", "e"] },
            { answer: "to", letters: ["o", "t"] },
            { answer: "switch", letters: ["w", "t", "s", "h", "i", "c"] },
            { answer: "off", letters: ["f", "o", "f"] },
          ],
        },
      ],
    },
  },
  {
    id: "b2-speaking-the-true-cost-of-cheap-clothes",
    level: "B2",
    title: "Moda ve Çevre",
    titleEn: "The True Cost of Cheap Clothes",
    summaryTr: "Hızlı modanın çevresel ve insani bedelini tartışma.",
    glossary: {
      afford: "gücü yetmek",
      alternative: "alternatif",
      apart: "(fall apart) dağılmak",
      brands: "markalar",
      ethical: "etik",
      necessarily: "mutlaka",
      wonder: "merak etmek",
    },
    model: {
      contactName: "Felix",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "15:53",
          text: "Look, five T-shirts for the price of one coffee!",
          textTr: "Bak, bir kahve fiyatına beş tişört!",
        },
        {
          id: "m2",
          sender: "me",
          time: "15:54",
          text: "Doesn't that make you wonder who made them, and for how much?",
          textTr:
            "Bu sana onları kimin, ne kadar paraya diktiğini düşündürmüyor mu?",
        },
        {
          id: "m3",
          sender: "them",
          time: "15:55",
          text: "I suppose so, but not everyone can afford expensive brands.",
          textTr: "Sanırım öyle ama herkesin pahalı markalara gücü yetmez.",
        },
        {
          id: "m4",
          sender: "me",
          time: "15:56",
          text: "True, though expensive doesn't necessarily mean ethical either.",
          textTr:
            "Doğru ama pahalı olması da mutlaka etik olduğu anlamına gelmez.",
        },
        {
          id: "m5",
          sender: "them",
          time: "15:58",
          text: "So what's the alternative?",
          textTr: "Peki alternatif ne?",
        },
        {
          id: "m6",
          sender: "me",
          time: "16:00",
          text: "Buy less, choose well and wear things until they fall apart.",
          textTr: "Daha az al, iyi seç ve dağılana kadar giy.",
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
            prompt: "How many clothes do you buy in a year?",
            promptTr: "Yılda kaç parça kıyafet alırsın?",
          },
          {
            id: "p2",
            prompt: "What is the oldest thing you still wear?",
            promptTr: "Hâlâ giydiğin en eski şey nedir?",
          },
          {
            id: "p3",
            prompt: "Do you care where your clothes are made?",
            promptTr: "Kıyafetlerinin nerede yapıldığı senin için önemli mi?",
          },
          {
            id: "p4",
            prompt: "How does advertising influence what you buy?",
            promptTr: "Reklamlar satın aldıklarını nasıl etkiler?",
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
            prompt: "Persuade a friend not to buy something.",
            promptTr: "Bir arkadaşını bir şeyi almamaya ikna et.",
          },
          {
            id: "b2",
            prompt: "Organise a clothes exchange with friends.",
            promptTr: "Arkadaşlarınla kıyafet takası düzenle.",
          },
          {
            id: "b3",
            prompt: "Defend cheap fashion.",
            promptTr: "Ucuz modayı savun.",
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
            prompt: "Do clothes tell us who a person is?",
            promptTr: "Kıyafetler bir insanın kim olduğunu anlatır mı?",
          },
          {
            id: "c2",
            prompt: "Should cheap imports be taxed?",
            promptTr: "Ucuz ithal ürünler vergilendirilmeli mi?",
          },
          {
            id: "c3",
            prompt: "Could you go a year without buying clothes?",
            promptTr: "Bir yıl kıyafet almadan durabilir misin?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Buy less and choose well",
          speakWhenDoneTr: "Daha az al ve iyi seç.",
          words: [
            { answer: "buy", letters: ["b", "y", "u"] },
            { answer: "less", letters: ["s", "l", "s", "e"] },
            { answer: "and", letters: ["a", "d", "n"] },
            { answer: "choose", letters: ["o", "o", "c", "h", "e", "s"] },
            { answer: "well", letters: ["e", "w", "l", "l"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Not everyone can afford expensive brands",
          speakWhenDoneTr: "Herkesin pahalı markalara gücü yetmez.",
          words: [
            { answer: "not", letters: ["t", "o", "n"] },
            {
              answer: "everyone",
              letters: ["v", "y", "o", "e", "e", "r", "e", "n"],
            },
            { answer: "can", letters: ["n", "a", "c"] },
            { answer: "afford", letters: ["f", "o", "f", "d", "r", "a"] },
            {
              answer: "expensive",
              letters: ["n", "v", "p", "e", "i", "e", "e", "x", "s"],
            },
            { answer: "brands", letters: ["a", "s", "n", "b", "d", "r"] },
          ],
        },
      ],
    },
  },
  {
    id: "b2-speaking-giving-a-statement",
    level: "B2",
    title: "Kaza Tanığı",
    titleEn: "Giving a Statement",
    summaryTr: "Tanık olunan bir olayı ayrıntılarıyla anlatma.",
    glossary: {
      brake: "fren yapmak",
      bright: "parlak",
      cyclist: "bisikletli",
      van: "minibüs",
      visible: "görünür",
      wheel: "tekerlek",
    },
    model: {
      contactName: "Officer Hayes",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "08:17",
          text: "Could you describe what you saw in your own words?",
          textTr: "Gördüklerinizi kendi sözcüklerinizle anlatır mısınız?",
        },
        {
          id: "m2",
          sender: "me",
          time: "08:18",
          text: "I was waiting to cross when a van came round the corner far too fast.",
          textTr:
            "Karşıya geçmek için beklerken bir minibüs köşeyi fazlasıyla hızlı döndü.",
        },
        {
          id: "m3",
          sender: "them",
          time: "08:19",
          text: "Did the driver try to brake?",
          textTr: "Sürücü fren yapmaya çalıştı mı?",
        },
        {
          id: "m4",
          sender: "me",
          time: "08:20",
          text: "He did, but the road was wet, and he hit the cyclist's back wheel.",
          textTr:
            "Çalıştı ama yol ıslaktı ve bisikletlinin arka tekerleğine çarptı.",
        },
        {
          id: "m5",
          sender: "them",
          time: "08:22",
          text: "Was the cyclist wearing anything bright?",
          textTr: "Bisikletlinin üzerinde parlak renkli bir şey var mıydı?",
        },
        {
          id: "m6",
          sender: "me",
          time: "08:23",
          text: "Yes, a yellow jacket. He should have been perfectly visible.",
          textTr: "Evet, sarı bir mont. Gayet net görünüyor olmalıydı.",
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
            prompt: "Have you ever witnessed an accident?",
            promptTr: "Hiç bir kazaya tanık oldun mu?",
          },
          {
            id: "p2",
            prompt: "How good is your memory for details?",
            promptTr: "Ayrıntılar konusunda hafızan ne kadar iyi?",
          },
          {
            id: "p3",
            prompt: "Would you stop to help a stranger?",
            promptTr: "Bir yabancıya yardım etmek için durur muydun?",
          },
          {
            id: "p4",
            prompt: "What makes roads dangerous in your city?",
            promptTr: "Şehrinde yolları tehlikeli yapan nedir?",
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
            prompt: "Describe an incident to the police.",
            promptTr: "Bir olayı polise anlat.",
          },
          {
            id: "b2",
            prompt: "You are the officer. Question a witness.",
            promptTr: "Sen polissin. Bir tanığı sorgula.",
          },
          {
            id: "b3",
            prompt: "Describe a person you saw this morning in detail.",
            promptTr: "Bu sabah gördüğün birini ayrıntılı tarif et.",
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
            prompt: "Can we trust our memories?",
            promptTr: "Anılarımıza güvenebilir miyiz?",
          },
          {
            id: "c2",
            prompt: "Should cycling helmets be compulsory?",
            promptTr: "Bisiklet kaskı zorunlu olmalı mı?",
          },
          {
            id: "c3",
            prompt: "Are cameras in the streets a good thing?",
            promptTr: "Sokaklardaki kameralar iyi bir şey mi?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "The van came round the corner too fast",
          speakWhenDoneTr: "Minibüs köşeyi çok hızlı döndü.",
          words: [
            { answer: "the", letters: ["h", "t", "e"] },
            { answer: "van", letters: ["n", "a", "v"] },
            { answer: "came", letters: ["c", "e", "a", "m"] },
            { answer: "round", letters: ["o", "u", "r", "d", "n"] },
            { answer: "the", letters: ["e", "t", "h"] },
            { answer: "corner", letters: ["n", "r", "r", "c", "o", "e"] },
            { answer: "too", letters: ["o", "o", "t"] },
            { answer: "fast", letters: ["a", "f", "s", "t"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Describe what you saw in your own words",
          speakWhenDoneTr: "Gördüklerini kendi sözcüklerinle anlat.",
          words: [
            {
              answer: "describe",
              letters: ["e", "r", "c", "e", "b", "s", "i", "d"],
            },
            { answer: "what", letters: ["h", "w", "a", "t"] },
            { answer: "you", letters: ["o", "u", "y"] },
            { answer: "saw", letters: ["w", "a", "s"] },
            { answer: "in", letters: ["n", "i"] },
            { answer: "your", letters: ["r", "y", "o", "u"] },
            { answer: "own", letters: ["w", "o", "n"] },
            { answer: "words", letters: ["o", "s", "r", "d", "w"] },
          ],
        },
      ],
    },
  },
  {
    id: "b2-speaking-homework-and-artificial-intelligence",
    level: "B2",
    title: "Yapay Zekâ ve Okul",
    titleEn: "Homework and Artificial Intelligence",
    summaryTr: "Öğrencilerin yapay zekâ kullanımı üzerine tartışma.",
    glossary: {
      essays: "kompozisyonlar",
      hand: "(hand in) teslim etmek",
      instance: "(for instance) örneğin",
      precisely: "aynen öyle",
      rather: "(rather than) yerine",
      reveal: "ortaya çıkarmak",
      suggesting: "öneren",
    },
    model: {
      contactName: "Professor Reid",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "18:28",
          text: "Half of my students hand in essays written by a machine.",
          textTr:
            "Öğrencilerimin yarısı bir makinenin yazdığı kompozisyonları teslim ediyor.",
        },
        {
          id: "m2",
          sender: "me",
          time: "18:29",
          text: "Perhaps the task itself needs to change, rather than the students.",
          textTr:
            "Belki de öğrencilerin değil, ödevin kendisinin değişmesi gerekiyor.",
        },
        {
          id: "m3",
          sender: "them",
          time: "18:31",
          text: "Are you suggesting that we simply allow it?",
          textTr: "Buna öylece izin vermemizi mi öneriyorsun?",
        },
        {
          id: "m4",
          sender: "me",
          time: "18:33",
          text: "Not without limits. They could explain their work aloud, for instance.",
          textTr:
            "Sınırsız değil. Örneğin çalışmalarını sözlü olarak açıklayabilirler.",
        },
        {
          id: "m5",
          sender: "them",
          time: "18:35",
          text: "That would reveal who really understands the subject.",
          textTr: "Bu, konuyu gerçekten kimin anladığını ortaya çıkarır.",
        },
        {
          id: "m6",
          sender: "me",
          time: "18:37",
          text: "Precisely. The tool isn't the enemy, but thinking still has to happen.",
          textTr: "Aynen öyle. Araç düşman değil ama düşünmek hâlâ şart.",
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
            prompt: "Do you use artificial intelligence for learning?",
            promptTr: "Öğrenmek için yapay zekâ kullanıyor musun?",
          },
          {
            id: "p2",
            prompt: "What should students never let a machine do?",
            promptTr: "Öğrenciler neyi asla bir makineye bırakmamalı?",
          },
          {
            id: "p3",
            prompt: "How has homework changed since your childhood?",
            promptTr: "Çocukluğundan beri ödevler nasıl değişti?",
          },
          {
            id: "p4",
            prompt: "What is the purpose of writing essays?",
            promptTr: "Kompozisyon yazmanın amacı nedir?",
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
            prompt: "Defend the use of new tools in class.",
            promptTr: "Sınıfta yeni araçların kullanımını savun.",
          },
          {
            id: "b2",
            prompt: "Explain to a student why copying is wrong.",
            promptTr: "Bir öğrenciye kopyanın neden yanlış olduğunu açıkla.",
          },
          {
            id: "b3",
            prompt: "Design a task that no machine could do.",
            promptTr: "Hiçbir makinenin yapamayacağı bir ödev tasarla.",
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
            prompt: "Will machines replace teachers?",
            promptTr: "Makineler öğretmenlerin yerini alacak mı?",
          },
          {
            id: "c2",
            prompt: "Are exams a fair way to measure knowledge?",
            promptTr: "Sınavlar bilgiyi ölçmenin adil bir yolu mu?",
          },
          {
            id: "c3",
            prompt: "Does technology make us lazy?",
            promptTr: "Teknoloji bizi tembelleştiriyor mu?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "The tool is not the enemy",
          speakWhenDoneTr: "Araç düşman değildir.",
          words: [
            { answer: "the", letters: ["e", "h", "t"] },
            { answer: "tool", letters: ["l", "o", "t", "o"] },
            { answer: "is", letters: ["s", "i"] },
            { answer: "not", letters: ["n", "t", "o"] },
            { answer: "the", letters: ["h", "t", "e"] },
            { answer: "enemy", letters: ["y", "e", "m", "e", "n"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Students could explain their work aloud",
          speakWhenDoneTr:
            "Öğrenciler çalışmalarını sözlü olarak açıklayabilir.",
          words: [
            {
              answer: "students",
              letters: ["t", "t", "d", "n", "s", "s", "e", "u"],
            },
            { answer: "could", letters: ["o", "c", "d", "l", "u"] },
            { answer: "explain", letters: ["i", "x", "p", "e", "a", "n", "l"] },
            { answer: "their", letters: ["h", "i", "e", "t", "r"] },
            { answer: "work", letters: ["k", "r", "o", "w"] },
            { answer: "aloud", letters: ["a", "u", "l", "d", "o"] },
          ],
        },
      ],
    },
  },
  {
    id: "b2-speaking-the-honest-food-critic",
    level: "B2",
    title: "Restoran Eleştirmeni",
    titleEn: "The Honest Food Critic",
    summaryTr: "Olumsuz bir eleştiriyi yapıcı biçimde dile getirme.",
    glossary: {
      admit: "kabul etmek",
      brutally: "acımasızca",
      course: "(main course) ana yemek",
      deserves: "hak eder",
      generations: "nesiller",
      overpowered: "bastırdı",
      stunning: "muhteşem",
    },
    model: {
      contactName: "Chef Antoine",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "10:18",
          text: "Be brutally honest. What did you make of the main course?",
          textTr: "Acımasızca dürüst ol. Ana yemeği nasıl buldun?",
        },
        {
          id: "m2",
          sender: "me",
          time: "10:20",
          text: "The fish was cooked beautifully, but the sauce overpowered it.",
          textTr: "Balık çok güzel pişmişti ama sos onu bastırdı.",
        },
        {
          id: "m3",
          sender: "them",
          time: "10:22",
          text: "Overpowered? That sauce has been in my family for generations!",
          textTr: "Bastırdı mı? O sos nesillerdir ailemde!",
        },
        {
          id: "m4",
          sender: "me",
          time: "10:23",
          text: "And it deserves a dish of its own. It would be stunning with lamb.",
          textTr:
            "Ve kendine ait bir yemeği hak ediyor. Kuzu etiyle muhteşem olurdu.",
        },
        {
          id: "m5",
          sender: "them",
          time: "10:24",
          text: "Hmm. I hate to admit it, but you may have a point.",
          textTr: "Hımm. Kabul etmekten nefret ediyorum ama haklı olabilirsin.",
        },
        {
          id: "m6",
          sender: "me",
          time: "10:26",
          text: "Whatever you do, don't touch the dessert. It was perfect.",
          textTr: "Ne yaparsan yap, tatlıya dokunma. Mükemmeldi.",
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
            prompt: "How do you react to criticism?",
            promptTr: "Eleştiriye nasıl tepki verirsin?",
          },
          {
            id: "p2",
            prompt: "Describe the best meal of your life.",
            promptTr: "Hayatının en güzel yemeğini anlat.",
          },
          {
            id: "p3",
            prompt: "Do you tell waiters when something is wrong?",
            promptTr: "Bir sorun olduğunda garsonlara söyler misin?",
          },
          {
            id: "p4",
            prompt: "Which family recipe should never change?",
            promptTr: "Hangi aile tarifi asla değişmemeli?",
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
            prompt: "Review a restaurant you know.",
            promptTr: "Bildiğin bir restoranı değerlendir.",
          },
          {
            id: "b2",
            prompt: "Criticise a dish without offending the cook.",
            promptTr: "Aşçıyı kırmadan bir yemeği eleştir.",
          },
          {
            id: "b3",
            prompt: "You are the chef. Defend your dish.",
            promptTr: "Sen şefsin. Yemeğini savun.",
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
            prompt: "Is honesty always the best policy?",
            promptTr: "Dürüstlük her zaman en iyi yol mudur?",
          },
          {
            id: "c2",
            prompt: "Do critics have too much power?",
            promptTr: "Eleştirmenlerin gücü çok mu fazla?",
          },
          {
            id: "c3",
            prompt: "Is cooking an art?",
            promptTr: "Yemek yapmak bir sanat mıdır?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "The sauce overpowered the fish",
          speakWhenDoneTr: "Sos balığı bastırdı.",
          words: [
            { answer: "the", letters: ["t", "e", "h"] },
            { answer: "sauce", letters: ["c", "e", "a", "s", "u"] },
            {
              answer: "overpowered",
              letters: ["e", "o", "o", "e", "w", "e", "r", "r", "p", "d", "v"],
            },
            { answer: "the", letters: ["t", "e", "h"] },
            { answer: "fish", letters: ["h", "i", "s", "f"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "You may have a point",
          speakWhenDoneTr: "Haklı olabilirsin.",
          words: [
            { answer: "you", letters: ["o", "u", "y"] },
            { answer: "may", letters: ["a", "m", "y"] },
            { answer: "have", letters: ["h", "v", "a", "e"] },
            { answer: "a", letters: ["a"] },
            { answer: "point", letters: ["t", "i", "o", "n", "p"] },
          ],
        },
      ],
    },
  },
  {
    id: "b2-speaking-saving-the-local-park",
    level: "B2",
    title: "Mahalle Toplantısı",
    titleEn: "Saving the Local Park",
    summaryTr: "Bir parkın korunması için yetkilileri ikna etme.",
    glossary: {
      decade: "on yıl",
      distance: "mesafe",
      due: "(with all due respect) tüm saygımla",
      elsewhere: "başka yerde",
      expense: "(at the expense of) pahasına",
      oak: "meşe",
      replace: "yerini almak",
      sapling: "fidan",
    },
    model: {
      contactName: "Councillor Webb",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "12:45",
          text: "The car park would bring visitors and money to the town.",
          textTr: "Otopark kasabaya ziyaretçi ve para getirir.",
        },
        {
          id: "m2",
          sender: "me",
          time: "12:46",
          text: "At the expense of the only green space within walking distance.",
          textTr: "Hem de yürüme mesafesindeki tek yeşil alan pahasına.",
        },
        {
          id: "m3",
          sender: "them",
          time: "12:48",
          text: "We'd plant new trees elsewhere to make up for it.",
          textTr: "Bunu telafi etmek için başka yere yeni ağaçlar dikeriz.",
        },
        {
          id: "m4",
          sender: "me",
          time: "12:49",
          text: "With all due respect, a sapling can't replace a hundred-year-old oak.",
          textTr:
            "Tüm saygımla, bir fidan yüz yıllık bir meşenin yerini tutamaz.",
        },
        {
          id: "m5",
          sender: "them",
          time: "12:51",
          text: "Then where do you suggest people should park?",
          textTr: "O zaman insanların nereye park etmesini önerirsiniz?",
        },
        {
          id: "m6",
          sender: "me",
          time: "12:53",
          text: "The old factory site has been empty for a decade. Why not use that?",
          textTr:
            "Eski fabrika alanı on yıldır boş. Neden orası kullanılmasın?",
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
            prompt: "How important are parks in a city?",
            promptTr: "Parklar bir şehirde ne kadar önemlidir?",
          },
          {
            id: "p2",
            prompt: "Have you ever protested against something?",
            promptTr: "Hiç bir şeyi protesto ettin mi?",
          },
          {
            id: "p3",
            prompt: "What would you change in your town?",
            promptTr: "Kasabanda neyi değiştirirdin?",
          },
          {
            id: "p4",
            prompt: "Who should decide how land is used?",
            promptTr: "Arazinin nasıl kullanılacağına kim karar vermeli?",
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
            prompt: "Persuade the council to build a playground.",
            promptTr: "Belediye meclisini oyun alanı yapmaya ikna et.",
          },
          {
            id: "b2",
            prompt: "Speak in favour of the car park.",
            promptTr: "Otopark lehine konuş.",
          },
          {
            id: "b3",
            prompt: "Invite neighbours to a public meeting.",
            promptTr: "Komşularını halk toplantısına davet et.",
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
            prompt: "Can ordinary people change local politics?",
            promptTr: "Sıradan insanlar yerel siyaseti değiştirebilir mi?",
          },
          {
            id: "c2",
            prompt: "Is progress always good?",
            promptTr: "İlerleme her zaman iyi midir?",
          },
          {
            id: "c3",
            prompt: "Trees or jobs?",
            promptTr: "Ağaçlar mı, iş imkânları mı?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "The old factory site is empty",
          speakWhenDoneTr: "Eski fabrika alanı boş.",
          words: [
            { answer: "the", letters: ["e", "h", "t"] },
            { answer: "old", letters: ["d", "o", "l"] },
            { answer: "factory", letters: ["c", "r", "y", "t", "a", "o", "f"] },
            { answer: "site", letters: ["i", "e", "s", "t"] },
            { answer: "is", letters: ["s", "i"] },
            { answer: "empty", letters: ["t", "p", "e", "y", "m"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Why not use the empty land instead",
          speakWhenDoneTr: "Neden bunun yerine boş arazi kullanılmasın?",
          words: [
            { answer: "why", letters: ["w", "y", "h"] },
            { answer: "not", letters: ["t", "n", "o"] },
            { answer: "use", letters: ["s", "e", "u"] },
            { answer: "the", letters: ["h", "e", "t"] },
            { answer: "empty", letters: ["y", "t", "m", "p", "e"] },
            { answer: "land", letters: ["n", "a", "l", "d"] },
            { answer: "instead", letters: ["i", "n", "s", "a", "d", "t", "e"] },
          ],
        },
      ],
    },
  },
  {
    id: "b2-speaking-travelling-solo",
    level: "B2",
    title: "Yalnız Seyahat",
    titleEn: "Travelling Solo",
    summaryTr: "Tek başına seyahat etmenin zorlukları ve özgürlüğü.",
    glossary: {
      differently: "farklı biçimde",
      locals: "yerli halk",
      lonely: "yalnız",
      own: "(on your own) tek başına",
      patience: "sabır",
      realised: "fark ettim",
      terrified: "çok korkmuş",
    },
    model: {
      contactName: "Vincent",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "16:03",
          text: "Weren't you scared, travelling through South America on your own?",
          textTr: "Güney Amerika'yı tek başına gezerken korkmadın mı?",
        },
        {
          id: "m2",
          sender: "me",
          time: "16:05",
          text: "Terrified, at first. Then I realised that most people wanted to help.",
          textTr:
            "Başta çok korktum. Sonra çoğu insanın yardım etmek istediğini fark ettim.",
        },
        {
          id: "m3",
          sender: "them",
          time: "16:06",
          text: "Didn't you ever get lonely?",
          textTr: "Hiç yalnızlık hissetmedin mi?",
        },
        {
          id: "m4",
          sender: "me",
          time: "16:07",
          text: "At dinner, sometimes. But I'd never have met so many locals with a friend beside me.",
          textTr:
            "Bazen akşam yemeklerinde. Ama yanımda bir arkadaşım olsa bu kadar yerli insanla asla tanışamazdım.",
        },
        {
          id: "m5",
          sender: "them",
          time: "16:09",
          text: "What would you do differently next time?",
          textTr: "Bir dahaki sefere neyi farklı yapardın?",
        },
        {
          id: "m6",
          sender: "me",
          time: "16:11",
          text: "I'd pack half the clothes and twice the patience.",
          textTr: "Yarısı kadar kıyafet, iki katı kadar sabır götürürdüm.",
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
            prompt: "Would you travel alone?",
            promptTr: "Tek başına seyahat eder miydin?",
          },
          {
            id: "p2",
            prompt: "Describe a time a stranger helped you abroad.",
            promptTr:
              "Yurt dışında bir yabancının sana yardım ettiği bir anı anlat.",
          },
          {
            id: "p3",
            prompt: "What do you learn about yourself when you travel?",
            promptTr: "Seyahat ederken kendin hakkında ne öğrenirsin?",
          },
          {
            id: "p4",
            prompt: "How do you deal with loneliness?",
            promptTr: "Yalnızlıkla nasıl başa çıkarsın?",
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
            prompt: "Reassure a parent who is worried about your trip.",
            promptTr: "Gezin için endişelenen bir ebeveyni rahatlat.",
          },
          {
            id: "b2",
            prompt: "Give safety tips for travelling alone.",
            promptTr: "Yalnız seyahat için güvenlik önerileri ver.",
          },
          {
            id: "b3",
            prompt: "Start a conversation with a local.",
            promptTr: "Yerli biriyle sohbet başlat.",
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
            prompt: "Is it better to travel with a plan or without one?",
            promptTr: "Planlı mı, plansız mı gezmek daha iyi?",
          },
          {
            id: "c2",
            prompt: "Tourist or traveller: is there a difference?",
            promptTr: "Turist mi, gezgin mi: Fark var mı?",
          },
          {
            id: "c3",
            prompt: "Does tourism harm local life?",
            promptTr: "Turizm yerel yaşama zarar verir mi?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Most people wanted to help me",
          speakWhenDoneTr: "Çoğu insan bana yardım etmek istedi.",
          words: [
            { answer: "most", letters: ["m", "s", "t", "o"] },
            { answer: "people", letters: ["e", "l", "p", "p", "e", "o"] },
            { answer: "wanted", letters: ["e", "n", "d", "a", "w", "t"] },
            { answer: "to", letters: ["o", "t"] },
            { answer: "help", letters: ["h", "p", "l", "e"] },
            { answer: "me", letters: ["e", "m"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "What would you do differently next time",
          speakWhenDoneTr: "Bir dahaki sefere neyi farklı yapardın?",
          words: [
            { answer: "what", letters: ["w", "h", "t", "a"] },
            { answer: "would", letters: ["l", "o", "w", "u", "d"] },
            { answer: "you", letters: ["y", "u", "o"] },
            { answer: "do", letters: ["o", "d"] },
            {
              answer: "differently",
              letters: ["t", "e", "y", "d", "l", "i", "n", "e", "f", "f", "r"],
            },
            { answer: "next", letters: ["t", "x", "n", "e"] },
            { answer: "time", letters: ["m", "i", "e", "t"] },
          ],
        },
      ],
    },
  },
  {
    id: "b2-speaking-brainstorming-a-campaign",
    level: "B2",
    title: "Reklam Ajansında",
    titleEn: "Brainstorming a Campaign",
    summaryTr: "Ekipçe fikir üretme ve fikirleri geliştirme.",
    glossary: {
      brilliant: "harika",
      focus: "odaklanmak",
      heading: "(heading to) yönelmek",
      mattress: "yatak",
      rested: "dinlenmiş",
      slogan: "slogan",
    },
    model: {
      contactName: "Creative Lead Owen",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "12:44",
          text: "We need a slogan for a mattress company. Any ideas at all?",
          textTr:
            "Bir yatak firması için slogana ihtiyacımız var. Herhangi bir fikir?",
        },
        {
          id: "m2",
          sender: "me",
          time: "12:45",
          text: "What if we focus on mornings instead of nights?",
          textTr: "Gece yerine sabaha odaklansak nasıl olur?",
        },
        {
          id: "m3",
          sender: "them",
          time: "12:46",
          text: "Go on. I like where this is heading.",
          textTr: "Devam et. Gidişatı sevdim.",
        },
        {
          id: "m4",
          sender: "me",
          time: "12:48",
          text: "Everyone sells sleep. We could sell the feeling of waking up rested.",
          textTr:
            "Herkes uyku satıyor. Biz dinlenmiş uyanma hissini satabiliriz.",
        },
        {
          id: "m5",
          sender: "them",
          time: "12:49",
          text: "Brilliant. Could we make it a little shorter and funnier?",
          textTr: "Harika. Biraz daha kısa ve komik yapabilir miyiz?",
        },
        {
          id: "m6",
          sender: "me",
          time: "12:51",
          text: "How about this: hate your alarm, love your bed.",
          textTr: "Şuna ne dersin: Alarmından nefret et, yatağını sev.",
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
            prompt: "What is the most memorable advert you have seen?",
            promptTr: "Gördüğün en akılda kalıcı reklam hangisi?",
          },
          {
            id: "p2",
            prompt: "Where do you get your best ideas?",
            promptTr: "En iyi fikirlerin nerede aklına gelir?",
          },
          {
            id: "p3",
            prompt: "Do adverts work on you?",
            promptTr: "Reklamlar sende işe yarar mı?",
          },
          {
            id: "p4",
            prompt: "Is it easier to be creative alone or in a team?",
            promptTr: "Yalnızken mi, ekiple mi yaratıcı olmak daha kolay?",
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
            prompt: "Invent a slogan for your city.",
            promptTr: "Şehrin için bir slogan bul.",
          },
          {
            id: "b2",
            prompt: "Build on a colleague's idea.",
            promptTr: "Bir meslektaşının fikrini geliştir.",
          },
          {
            id: "b3",
            prompt: "Sell an ordinary spoon in one minute.",
            promptTr: "Sıradan bir kaşığı bir dakikada sat.",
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
            prompt: "Should adverts aimed at children be banned?",
            promptTr: "Çocuklara yönelik reklamlar yasaklanmalı mı?",
          },
          {
            id: "c2",
            prompt: "Is there such a thing as a bad idea?",
            promptTr: "Kötü fikir diye bir şey var mıdır?",
          },
          {
            id: "c3",
            prompt: "Would you pay to avoid adverts?",
            promptTr: "Reklamlardan kurtulmak için para öder miydin?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Everyone sells sleep but we sell mornings",
          speakWhenDoneTr: "Herkes uyku satar ama biz sabah satarız.",
          words: [
            {
              answer: "everyone",
              letters: ["v", "e", "e", "n", "o", "e", "r", "y"],
            },
            { answer: "sells", letters: ["e", "l", "l", "s", "s"] },
            { answer: "sleep", letters: ["e", "e", "s", "p", "l"] },
            { answer: "but", letters: ["t", "u", "b"] },
            { answer: "we", letters: ["e", "w"] },
            { answer: "sell", letters: ["l", "s", "e", "l"] },
            {
              answer: "mornings",
              letters: ["n", "g", "s", "r", "m", "i", "o", "n"],
            },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "What if we focus on something else",
          speakWhenDoneTr: "Başka bir şeye odaklansak nasıl olur?",
          words: [
            { answer: "what", letters: ["a", "w", "t", "h"] },
            { answer: "if", letters: ["f", "i"] },
            { answer: "we", letters: ["e", "w"] },
            { answer: "focus", letters: ["s", "f", "c", "u", "o"] },
            { answer: "on", letters: ["n", "o"] },
            {
              answer: "something",
              letters: ["t", "i", "o", "n", "h", "m", "e", "g", "s"],
            },
            { answer: "else", letters: ["e", "l", "e", "s"] },
          ],
        },
      ],
    },
  },
  {
    id: "b2-speaking-a-language-nobody-speaks",
    level: "B2",
    title: "Dil Kayboluyor",
    titleEn: "A Language Nobody Speaks",
    summaryTr: "Yok olmakta olan bir dil ve kültürel miras üzerine söyleşi.",
    glossary: {
      disappears: "yok olur",
      fewer: "daha az",
      fluently: "akıcı biçimde",
      granddaughter: "kız torun",
      records: "kaydeder",
      safe: "güvenli",
    },
    model: {
      contactName: "Elder Tomas",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "me",
          time: "09:56",
          text: "How many people still speak your language fluently?",
          textTr: "Dilinizi hâlâ akıcı konuşan kaç kişi var?",
        },
        {
          id: "m2",
          sender: "them",
          time: "09:57",
          text: "Fewer than twenty, and most of us are over seventy.",
          textTr: "Yirmiden az ve çoğumuz yetmişin üzerinde.",
        },
        {
          id: "m3",
          sender: "me",
          time: "09:58",
          text: "What gets lost when a language disappears?",
          textTr: "Bir dil yok olduğunda ne kaybolur?",
        },
        {
          id: "m4",
          sender: "them",
          time: "09:59",
          text: "Our word for snow that is safe to walk on, for example. And all the jokes.",
          textTr:
            "Örneğin üzerinde yürümesi güvenli kar için kullandığımız sözcük. Bir de bütün şakalar.",
        },
        {
          id: "m5",
          sender: "me",
          time: "10:00",
          text: "Are younger people interested in learning it?",
          textTr: "Gençler onu öğrenmeye ilgi duyuyor mu?",
        },
        {
          id: "m6",
          sender: "them",
          time: "10:02",
          text: "More than before. My granddaughter records my stories on her phone.",
          textTr:
            "Eskisinden fazla. Torunum hikâyelerimi telefonuna kaydediyor.",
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
            prompt: "Are there any endangered languages in your country?",
            promptTr: "Ülkende yok olma tehlikesinde diller var mı?",
          },
          {
            id: "p2",
            prompt: "Which words do only older people use?",
            promptTr: "Hangi sözcükleri sadece yaşlılar kullanır?",
          },
          {
            id: "p3",
            prompt: "Does speaking another language change you?",
            promptTr: "Başka bir dil konuşmak seni değiştirir mi?",
          },
          {
            id: "p4",
            prompt: "What would you like to record from your grandparents?",
            promptTr: "Büyükannenden ve büyükbabandan neyi kaydetmek isterdin?",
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
            prompt: "Interview an older person about the past.",
            promptTr: "Yaşlı biriyle geçmiş hakkında söyleşi yap.",
          },
          {
            id: "b2",
            prompt: "Teach someone three words from your dialect.",
            promptTr: "Birine ağzından üç sözcük öğret.",
          },
          {
            id: "b3",
            prompt: "Persuade teenagers to learn an old language.",
            promptTr: "Gençleri eski bir dili öğrenmeye ikna et.",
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
            prompt: "Would the world be better with one language?",
            promptTr: "Dünya tek bir dille daha mı iyi olurdu?",
          },
          {
            id: "c2",
            prompt: "Should schools teach local languages?",
            promptTr: "Okullar yerel dilleri öğretmeli mi?",
          },
          {
            id: "c3",
            prompt: "Can a language be brought back to life?",
            promptTr: "Bir dil yeniden canlandırılabilir mi?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "She records my stories on her phone",
          speakWhenDoneTr: "Hikâyelerimi telefonuna kaydediyor.",
          words: [
            { answer: "she", letters: ["h", "e", "s"] },
            { answer: "records", letters: ["o", "c", "r", "s", "d", "r", "e"] },
            { answer: "my", letters: ["y", "m"] },
            { answer: "stories", letters: ["t", "s", "r", "o", "s", "e", "i"] },
            { answer: "on", letters: ["n", "o"] },
            { answer: "her", letters: ["h", "r", "e"] },
            { answer: "phone", letters: ["e", "n", "o", "p", "h"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "What gets lost when a language dies",
          speakWhenDoneTr: "Bir dil öldüğünde ne kaybolur?",
          words: [
            { answer: "what", letters: ["w", "t", "h", "a"] },
            { answer: "gets", letters: ["e", "g", "t", "s"] },
            { answer: "lost", letters: ["t", "l", "s", "o"] },
            { answer: "when", letters: ["w", "e", "h", "n"] },
            { answer: "a", letters: ["a"] },
            {
              answer: "language",
              letters: ["l", "u", "a", "g", "e", "a", "n", "g"],
            },
            { answer: "dies", letters: ["i", "e", "s", "d"] },
          ],
        },
      ],
    },
  },
  {
    id: "b2-speaking-adopting-a-difficult-dog",
    level: "B2",
    title: "Evlat Edinilen Köpek",
    titleEn: "Adopting a Difficult Dog",
    summaryTr: "Zor bir köpeği sahiplenme öncesi dürüst görüşme.",
    glossary: {
      hurry: "acele",
      nervous: "gergin",
      ought: "(ought to) -meli",
      previous: "önceki",
      suspect: "şüphelenmek",
      treated: "davranılmış",
    },
    model: {
      contactName: "Shelter Worker Glen",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "15:33",
          text: "Before you decide, you ought to know that Bruno is nervous around men.",
          textTr:
            "Karar vermeden önce Bruno'nun erkeklerin yanında gergin olduğunu bilmelisiniz.",
        },
        {
          id: "m2",
          sender: "me",
          time: "15:35",
          text: "Was he badly treated by his previous owner?",
          textTr: "Önceki sahibi ona kötü mü davranmış?",
        },
        {
          id: "m3",
          sender: "them",
          time: "15:37",
          text: "We suspect so. It took him weeks to let anyone touch him.",
          textTr:
            "Öyle olduğundan şüpheleniyoruz. Birinin ona dokunmasına izin vermesi haftalar sürdü.",
        },
        {
          id: "m4",
          sender: "me",
          time: "15:39",
          text: "I live alone, I work from home, and I'm in no hurry.",
          textTr: "Yalnız yaşıyorum, evden çalışıyorum ve hiç acelem yok.",
        },
        {
          id: "m5",
          sender: "them",
          time: "15:40",
          text: "That's exactly what he needs. Would you like to spend an hour with him?",
          textTr:
            "Tam da ihtiyacı olan bu. Onunla bir saat geçirmek ister misiniz?",
        },
        {
          id: "m6",
          sender: "me",
          time: "15:42",
          text: "I'd love to. I'll just sit down and let him come to me.",
          textTr:
            "Çok isterim. Sadece oturup onun bana gelmesini bekleyeceğim.",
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
            prompt: "Would you adopt an adult animal?",
            promptTr: "Yetişkin bir hayvan sahiplenir miydin?",
          },
          {
            id: "p2",
            prompt: "How can you earn an animal's trust?",
            promptTr: "Bir hayvanın güveni nasıl kazanılır?",
          },
          {
            id: "p3",
            prompt: "What should people consider before getting a pet?",
            promptTr: "Evcil hayvan almadan önce neler düşünülmeli?",
          },
          {
            id: "p4",
            prompt: "How are street animals treated in your city?",
            promptTr: "Şehrinde sokak hayvanlarına nasıl davranılıyor?",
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
            prompt: "Interview someone who wants to adopt a dog.",
            promptTr: "Köpek sahiplenmek isteyen biriyle görüşme yap.",
          },
          {
            id: "b2",
            prompt: "Convince your family to adopt a pet.",
            promptTr: "Aileni bir hayvan sahiplenmeye ikna et.",
          },
          {
            id: "b3",
            prompt: "Describe the character of an animal you know.",
            promptTr: "Tanıdığın bir hayvanın karakterini anlat.",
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
            prompt: "Should buying pets in shops be banned?",
            promptTr: "Dükkânlardan evcil hayvan satışı yasaklanmalı mı?",
          },
          {
            id: "c2",
            prompt: "Do animals have feelings like ours?",
            promptTr: "Hayvanların bizimki gibi duyguları var mı?",
          },
          {
            id: "c3",
            prompt: "Are you a patient person?",
            promptTr: "Sabırlı biri misin?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "He is nervous around strangers",
          speakWhenDoneTr: "Yabancıların yanında gergindir.",
          words: [
            { answer: "he", letters: ["e", "h"] },
            { answer: "is", letters: ["s", "i"] },
            { answer: "nervous", letters: ["o", "r", "v", "s", "e", "n", "u"] },
            { answer: "around", letters: ["r", "d", "o", "n", "a", "u"] },
            {
              answer: "strangers",
              letters: ["g", "r", "a", "n", "s", "e", "s", "t", "r"],
            },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Let him come to you",
          speakWhenDoneTr: "Onun sana gelmesine izin ver.",
          words: [
            { answer: "let", letters: ["l", "t", "e"] },
            { answer: "him", letters: ["i", "h", "m"] },
            { answer: "come", letters: ["o", "c", "m", "e"] },
            { answer: "to", letters: ["o", "t"] },
            { answer: "you", letters: ["o", "y", "u"] },
          ],
        },
      ],
    },
  },
  {
    id: "b2-speaking-after-losing-the-final",
    level: "B2",
    title: "Final Maçından Sonra",
    titleEn: "After Losing the Final",
    summaryTr: "Yenilgiyi olgunlukla değerlendiren bir röportaj.",
    glossary: {
      blaming: "suçlayan",
      close: "yakın",
      gutted: "yıkılmış",
      hide: "saklanmak",
      incredibly: "inanılmaz derecede",
      matters: "önemlidir",
      referee: "hakem",
    },
    model: {
      contactName: "Reporter Neville",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "13:02",
          text: "You came so close tonight. How are you feeling?",
          textTr: "Bu gece çok yaklaştınız. Neler hissediyorsunuz?",
        },
        {
          id: "m2",
          sender: "me",
          time: "13:03",
          text: "Gutted, of course, but incredibly proud of the team.",
          textTr: "Elbette yıkıldım ama takımla inanılmaz gurur duyuyorum.",
        },
        {
          id: "m3",
          sender: "them",
          time: "13:04",
          text: "Some fans are blaming the referee for that late penalty.",
          textTr:
            "Bazı taraftarlar o son dakika penaltısı için hakemi suçluyor.",
        },
        {
          id: "m4",
          sender: "me",
          time: "13:06",
          text: "I'm not going to hide behind that. We missed our chances.",
          textTr: "Bunun arkasına saklanmayacağım. Fırsatlarımızı kaçırdık.",
        },
        {
          id: "m5",
          sender: "them",
          time: "13:07",
          text: "What will you tell the younger players tomorrow?",
          textTr: "Yarın genç oyunculara ne söyleyeceksiniz?",
        },
        {
          id: "m6",
          sender: "me",
          time: "13:09",
          text: "That losing hurts because it matters, and that we start again on Monday.",
          textTr:
            "Yenilginin önemli olduğu için acıttığını ve pazartesi yeniden başlayacağımızı.",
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
            prompt: "How do you handle losing?",
            promptTr: "Kaybetmekle nasıl başa çıkarsın?",
          },
          {
            id: "p2",
            prompt: "Describe a match you will never forget.",
            promptTr: "Asla unutmayacağın bir maçı anlat.",
          },
          {
            id: "p3",
            prompt: "What can sport teach children?",
            promptTr: "Spor çocuklara ne öğretebilir?",
          },
          {
            id: "p4",
            prompt: "Do you make excuses when you fail?",
            promptTr: "Başarısız olduğunda bahane bulur musun?",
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
            prompt: "Interview an athlete after a big win.",
            promptTr:
              "Büyük bir galibiyetten sonra bir sporcuyla röportaj yap.",
          },
          {
            id: "b2",
            prompt: "Give a team talk at half time.",
            promptTr: "Devre arasında takıma konuşma yap.",
          },
          {
            id: "b3",
            prompt: "Comfort a child who has lost a game.",
            promptTr: "Oyunu kaybeden bir çocuğu teselli et.",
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
            prompt: "Are footballers paid too much?",
            promptTr: "Futbolculara çok mu para ödeniyor?",
          },
          {
            id: "c2",
            prompt: "Is winning everything?",
            promptTr: "Kazanmak her şey midir?",
          },
          {
            id: "c3",
            prompt: "Should technology replace referees?",
            promptTr: "Teknoloji hakemlerin yerini almalı mı?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "We missed our chances tonight",
          speakWhenDoneTr: "Bu gece fırsatlarımızı kaçırdık.",
          words: [
            { answer: "we", letters: ["e", "w"] },
            { answer: "missed", letters: ["d", "s", "e", "i", "m", "s"] },
            { answer: "our", letters: ["o", "r", "u"] },
            { answer: "chances", letters: ["n", "a", "c", "h", "c", "s", "e"] },
            { answer: "tonight", letters: ["o", "n", "t", "i", "h", "t", "g"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Losing hurts because it matters",
          speakWhenDoneTr: "Kaybetmek önemli olduğu için acıtır.",
          words: [
            { answer: "losing", letters: ["n", "g", "o", "l", "i", "s"] },
            { answer: "hurts", letters: ["r", "u", "s", "h", "t"] },
            { answer: "because", letters: ["u", "e", "b", "s", "a", "e", "c"] },
            { answer: "it", letters: ["t", "i"] },
            { answer: "matters", letters: ["s", "e", "r", "m", "t", "t", "a"] },
          ],
        },
      ],
    },
  },
  {
    id: "b2-speaking-renovating-on-a-budget",
    level: "B2",
    title: "Yeni Eve Tasarım",
    titleEn: "Renovating on a Budget",
    summaryTr: "Tadilat önceliklerini ve maliyeti ustayla konuşma.",
    glossary: {
      bills: "faturalar",
      decent: "düzgün",
      doorway: "kapı açıklığı",
      estimate: "maliyet tahmini",
      knocking: "(knocking down) yıkma",
      widened: "genişlettik",
    },
    model: {
      contactName: "Builder Pete",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "13:06",
          text: "Knocking down that wall will cost more than you think.",
          textTr: "O duvarı yıkmak sandığınızdan pahalıya gelir.",
        },
        {
          id: "m2",
          sender: "me",
          time: "13:07",
          text: "What if we just widened the doorway instead?",
          textTr: "Onun yerine sadece kapı açıklığını genişletsek nasıl olur?",
        },
        {
          id: "m3",
          sender: "them",
          time: "13:09",
          text: "That would save you about a third of the price.",
          textTr: "Bu, fiyatın yaklaşık üçte birini kazandırır.",
        },
        {
          id: "m4",
          sender: "me",
          time: "13:11",
          text: "Good. I'd rather spend the money on decent windows.",
          textTr: "Güzel. Parayı düzgün pencerelere harcamayı yeğlerim.",
        },
        {
          id: "m5",
          sender: "them",
          time: "13:13",
          text: "Wise choice. You'll notice the difference in your heating bills.",
          textTr:
            "Akıllıca bir seçim. Farkı ısınma faturalarınızda göreceksiniz.",
        },
        {
          id: "m6",
          sender: "me",
          time: "13:15",
          text: "Could you send me a written estimate before we go any further?",
          textTr:
            "Daha ileri gitmeden bana yazılı bir maliyet tahmini gönderir misiniz?",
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
            prompt: "What would you change in your home?",
            promptTr: "Evinde neyi değiştirirdin?",
          },
          {
            id: "p2",
            prompt: "Are you good at repairing things?",
            promptTr: "Tamirat işlerinde iyi misin?",
          },
          {
            id: "p3",
            prompt: "Describe the worst building you know.",
            promptTr: "Bildiğin en kötü binayı anlat.",
          },
          {
            id: "p4",
            prompt: "How do you choose between two expensive options?",
            promptTr: "İki pahalı seçenek arasında nasıl karar verirsin?",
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
            prompt: "Discuss a renovation with a builder.",
            promptTr: "Bir ustayla tadilatı konuş.",
          },
          {
            id: "b2",
            prompt: "The work is late. Complain to the builder.",
            promptTr: "İş gecikti. Ustaya şikâyet et.",
          },
          {
            id: "b3",
            prompt: "Describe your dream kitchen.",
            promptTr: "Hayalindeki mutfağı anlat.",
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
            prompt: "Modern or traditional houses?",
            promptTr: "Modern evler mi, geleneksel evler mi?",
          },
          {
            id: "c2",
            prompt: "Would you build your own house?",
            promptTr: "Kendi evini inşa eder miydin?",
          },
          {
            id: "c3",
            prompt: "Is it worth paying more for quality?",
            promptTr: "Kalite için daha fazla ödemeye değer mi?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Could you send me a written estimate",
          speakWhenDoneTr: "Bana yazılı bir maliyet tahmini gönderir misiniz?",
          words: [
            { answer: "could", letters: ["d", "o", "c", "u", "l"] },
            { answer: "you", letters: ["o", "y", "u"] },
            { answer: "send", letters: ["d", "s", "n", "e"] },
            { answer: "me", letters: ["e", "m"] },
            { answer: "a", letters: ["a"] },
            { answer: "written", letters: ["t", "w", "r", "n", "e", "i", "t"] },
            {
              answer: "estimate",
              letters: ["t", "e", "a", "e", "m", "s", "i", "t"],
            },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "It will cost more than you think",
          speakWhenDoneTr: "Sandığından daha pahalıya gelecek.",
          words: [
            { answer: "it", letters: ["t", "i"] },
            { answer: "will", letters: ["i", "l", "l", "w"] },
            { answer: "cost", letters: ["t", "c", "o", "s"] },
            { answer: "more", letters: ["m", "e", "r", "o"] },
            { answer: "than", letters: ["h", "t", "a", "n"] },
            { answer: "you", letters: ["y", "u", "o"] },
            { answer: "think", letters: ["k", "h", "i", "t", "n"] },
          ],
        },
      ],
    },
  },
  {
    id: "b2-speaking-arguing-with-a-sceptic",
    level: "B2",
    title: "Komplo Teorisi",
    titleEn: "Arguing with a Sceptic",
    summaryTr: "Asılsız iddialara mantıklı ve saygılı karşılık verme.",
    glossary: {
      bounce: "yansıtmak",
      curiosity: "(out of curiosity) meraktan",
      either: "(olumsuz) de, da",
      faked: "sahtesi yapılmış",
      mirrors: "aynalar",
      proof: "kanıt",
    },
    model: {
      contactName: "Uncle Ray",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "11:41",
          text: "I'm telling you, nobody has ever been to the Moon.",
          textTr: "Sana söylüyorum, kimse Ay'a gitmedi.",
        },
        {
          id: "m2",
          sender: "me",
          time: "11:43",
          text: "What would it take to change your mind, out of curiosity?",
          textTr:
            "Sırf meraktan soruyorum, fikrini değiştirmek için ne gerekir?",
        },
        {
          id: "m3",
          sender: "them",
          time: "11:45",
          text: "Real proof. Photographs can be faked, you know.",
          textTr: "Gerçek kanıt. Fotoğraflar sahte olabilir, biliyorsun.",
        },
        {
          id: "m4",
          sender: "me",
          time: "11:47",
          text: "They left mirrors there, and scientists still bounce lasers off them today.",
          textTr:
            "Oraya aynalar bıraktılar ve bilim insanları bugün hâlâ onlardan lazer yansıtıyor.",
        },
        {
          id: "m5",
          sender: "them",
          time: "11:49",
          text: "Well, I've never seen that with my own eyes.",
          textTr: "Ee, ben bunu kendi gözlerimle hiç görmedim.",
        },
        {
          id: "m6",
          sender: "me",
          time: "11:51",
          text: "You've never seen your own brain either, but I trust it's there!",
          textTr:
            "Kendi beynini de hiç görmedin ama orada olduğuna inanıyorum!",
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
            prompt: "Why do people believe in conspiracy theories?",
            promptTr: "İnsanlar neden komplo teorilerine inanır?",
          },
          {
            id: "p2",
            prompt: "What would change your mind about something important?",
            promptTr: "Önemli bir konuda fikrini ne değiştirirdi?",
          },
          {
            id: "p3",
            prompt: "Do you enjoy arguing?",
            promptTr: "Tartışmayı sever misin?",
          },
          {
            id: "p4",
            prompt: "Who do you disagree with most often?",
            promptTr: "En sık kiminle aynı fikirde olmazsın?",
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
            prompt: "Challenge a false claim respectfully.",
            promptTr: "Yanlış bir iddiaya saygılı biçimde karşı çık.",
          },
          {
            id: "b2",
            prompt: "Defend something that sounds impossible but is true.",
            promptTr: "İmkânsız gibi görünen ama doğru olan bir şeyi savun.",
          },
          {
            id: "b3",
            prompt: "End an argument without agreeing.",
            promptTr: "Aynı fikirde olmadan bir tartışmayı bitir.",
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
            prompt: "Can facts alone change minds?",
            promptTr: "Tek başına gerçekler fikirleri değiştirebilir mi?",
          },
          {
            id: "c2",
            prompt: "Should family dinners be free of politics?",
            promptTr: "Aile yemeklerinde siyaset konuşulmamalı mı?",
          },
          {
            id: "c3",
            prompt: "Is it healthy to doubt everything?",
            promptTr: "Her şeyden şüphe etmek sağlıklı mı?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "What would change your mind",
          speakWhenDoneTr: "Fikrini ne değiştirirdi?",
          words: [
            { answer: "what", letters: ["t", "h", "a", "w"] },
            { answer: "would", letters: ["u", "l", "o", "w", "d"] },
            { answer: "change", letters: ["c", "n", "h", "e", "g", "a"] },
            { answer: "your", letters: ["y", "r", "u", "o"] },
            { answer: "mind", letters: ["m", "i", "d", "n"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Photographs can be faked",
          speakWhenDoneTr: "Fotoğraflar sahte olabilir.",
          words: [
            {
              answer: "photographs",
              letters: ["t", "h", "p", "s", "h", "g", "o", "p", "r", "o", "a"],
            },
            { answer: "can", letters: ["a", "n", "c"] },
            { answer: "be", letters: ["e", "b"] },
            { answer: "faked", letters: ["e", "k", "d", "a", "f"] },
          ],
        },
      ],
    },
  },
  {
    id: "b2-speaking-breaking-difficult-news",
    level: "B2",
    title: "İşten Çıkarma Haberi",
    titleEn: "Breaking Difficult News",
    summaryTr: "Zor bir haberi duyarlılıkla verme ve karşılama.",
    glossary: {
      cut: "kaldırılmış",
      effect: "(take effect) yürürlüğe girmek",
      expecting: "bekleyen",
      merger: "şirket birleşmesi",
      person: "(in person) yüz yüze",
      references: "referanslar",
      sign: "imzalamak",
    },
    model: {
      contactName: "HR Manager Colin",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "12:02",
          text: "Please have a seat. I'm afraid this isn't an easy conversation.",
          textTr: "Lütfen oturun. Korkarım bu kolay bir konuşma olmayacak.",
        },
        {
          id: "m2",
          sender: "me",
          time: "12:03",
          text: "I've been expecting it since the merger, if I'm honest.",
          textTr: "Dürüst olmak gerekirse birleşmeden beri bunu bekliyordum.",
        },
        {
          id: "m3",
          sender: "them",
          time: "12:05",
          text: "Your position is being cut, along with twelve others.",
          textTr: "On iki pozisyonla birlikte sizinki de kaldırılıyor.",
        },
        {
          id: "m4",
          sender: "me",
          time: "12:06",
          text: "I appreciate you telling me in person. When does it take effect?",
          textTr:
            "Bana yüz yüze söylediğiniz için teşekkür ederim. Ne zaman geçerli olacak?",
        },
        {
          id: "m5",
          sender: "them",
          time: "12:08",
          text: "At the end of June. We'll help you with training and references.",
          textTr:
            "Haziran sonunda. Eğitim ve referans konusunda size yardımcı olacağız.",
        },
        {
          id: "m6",
          sender: "me",
          time: "12:09",
          text: "I'd like a few days to think before I sign anything.",
          textTr:
            "Bir şey imzalamadan önce düşünmek için birkaç gün istiyorum.",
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
            prompt: "How would you like to receive bad news?",
            promptTr: "Kötü haberi nasıl almak isterdin?",
          },
          {
            id: "p2",
            prompt: "Describe a setback that turned out well.",
            promptTr: "Sonu iyi biten bir aksiliği anlat.",
          },
          {
            id: "p3",
            prompt: "How secure are jobs in your country?",
            promptTr: "Ülkende işler ne kadar güvenceli?",
          },
          {
            id: "p4",
            prompt: "What would you do in your first week without work?",
            promptTr: "İşsiz kaldığın ilk hafta ne yapardın?",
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
            prompt: "Give someone disappointing news kindly.",
            promptTr:
              "Birine hayal kırıklığı yaratacak bir haberi nazikçe ver.",
          },
          {
            id: "b2",
            prompt: "Support a friend who has lost their job.",
            promptTr: "İşini kaybeden bir arkadaşına destek ol.",
          },
          {
            id: "b3",
            prompt: "Ask questions before you sign a contract.",
            promptTr: "Sözleşme imzalamadan önce sorular sor.",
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
            prompt: "Is it acceptable to give bad news by email?",
            promptTr: "Kötü haberi e-postayla vermek kabul edilebilir mi?",
          },
          {
            id: "c2",
            prompt: "Should companies retrain their workers?",
            promptTr: "Şirketler çalışanlarını yeniden eğitmeli mi?",
          },
          {
            id: "c3",
            prompt: "Is change always an opportunity?",
            promptTr: "Değişim her zaman bir fırsat mıdır?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "I need a few days to think",
          speakWhenDoneTr: "Düşünmek için birkaç güne ihtiyacım var.",
          words: [
            { answer: "i", letters: ["i"] },
            { answer: "need", letters: ["e", "d", "e", "n"] },
            { answer: "a", letters: ["a"] },
            { answer: "few", letters: ["e", "w", "f"] },
            { answer: "days", letters: ["s", "a", "d", "y"] },
            { answer: "to", letters: ["o", "t"] },
            { answer: "think", letters: ["n", "i", "k", "h", "t"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Thank you for telling me in person",
          speakWhenDoneTr: "Bana yüz yüze söylediğiniz için teşekkürler.",
          words: [
            { answer: "thank", letters: ["k", "t", "n", "h", "a"] },
            { answer: "you", letters: ["u", "y", "o"] },
            { answer: "for", letters: ["r", "o", "f"] },
            { answer: "telling", letters: ["n", "g", "t", "i", "l", "l", "e"] },
            { answer: "me", letters: ["e", "m"] },
            { answer: "in", letters: ["n", "i"] },
            { answer: "person", letters: ["n", "e", "p", "s", "r", "o"] },
          ],
        },
      ],
    },
  },
  {
    id: "b2-speaking-living-with-less",
    level: "B2",
    title: "Minimalist Yaşam",
    titleEn: "Living with Less",
    summaryTr: "Eşyalardan arınma ve sade yaşam üzerine sohbet.",
    glossary: {
      apart: "(apart from) dışında",
      charger: "şarj aleti",
      entire: "bütün",
      junk: "hurda",
      liberating: "özgürleştirici",
      nearly: "neredeyse",
      owned: "sahip oldu",
      though: "yine de",
    },
    model: {
      contactName: "Jonas",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "10:22",
          text: "I can't believe you gave away nearly everything you owned.",
          textTr: "Sahip olduğun neredeyse her şeyi verdiğine inanamıyorum.",
        },
        {
          id: "m2",
          sender: "me",
          time: "10:23",
          text: "It was strangely liberating, apart from the books. That hurt.",
          textTr:
            "Kitaplar dışında tuhaf biçimde özgürleştiriciydi. O kısmı acıttı.",
        },
        {
          id: "m3",
          sender: "them",
          time: "10:24",
          text: "What made you do it in the first place?",
          textTr: "Bunu en başta yapmana ne sebep oldu?",
        },
        {
          id: "m4",
          sender: "me",
          time: "10:25",
          text: "I spent an entire weekend looking for a charger among boxes of junk.",
          textTr:
            "Bütün bir hafta sonunu hurda kutularının arasında şarj aleti arayarak geçirdim.",
        },
        {
          id: "m5",
          sender: "them",
          time: "10:26",
          text: "I couldn't live without my collections, though.",
          textTr: "Yine de ben koleksiyonlarım olmadan yaşayamazdım.",
        },
        {
          id: "m6",
          sender: "me",
          time: "10:27",
          text: "Then keep them! The point is to own things, not to be owned by them.",
          textTr:
            "O zaman sakla! Mesele eşyalara sahip olmak, eşyaların sana sahip olması değil.",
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
            prompt: "What could you easily live without?",
            promptTr: "Ne olmadan kolayca yaşayabilirsin?",
          },
          {
            id: "p2",
            prompt: "Do you collect anything?",
            promptTr: "Herhangi bir şeyin koleksiyonunu yapar mısın?",
          },
          {
            id: "p3",
            prompt: "Why is it hard to throw things away?",
            promptTr: "Bir şeyleri atmak neden zordur?",
          },
          {
            id: "p4",
            prompt: "What three objects would you save from a fire?",
            promptTr: "Yangından hangi üç eşyayı kurtarırdın?",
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
            prompt: "Help a friend clear out a wardrobe.",
            promptTr: "Bir arkadaşının dolabını boşaltmasına yardım et.",
          },
          {
            id: "b2",
            prompt: "Defend having lots of things.",
            promptTr: "Çok eşyaya sahip olmayı savun.",
          },
          {
            id: "b3",
            prompt: "Describe an object with a story behind it.",
            promptTr: "Ardında bir hikâye olan bir eşyayı anlat.",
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
            prompt: "Does owning less make us freer?",
            promptTr: "Daha az şeye sahip olmak bizi daha özgür kılar mı?",
          },
          {
            id: "c2",
            prompt: "Is minimalism only for rich people?",
            promptTr: "Minimalizm sadece zenginler için mi?",
          },
          {
            id: "c3",
            prompt: "Would you rather have experiences or things?",
            promptTr: "Deneyim mi, eşya mı yeğlersin?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Own things but do not be owned by them",
          speakWhenDoneTr:
            "Eşyalara sahip ol ama onların sana sahip olmasına izin verme.",
          words: [
            { answer: "own", letters: ["w", "n", "o"] },
            { answer: "things", letters: ["t", "n", "g", "h", "i", "s"] },
            { answer: "but", letters: ["b", "t", "u"] },
            { answer: "do", letters: ["o", "d"] },
            { answer: "not", letters: ["o", "t", "n"] },
            { answer: "be", letters: ["e", "b"] },
            { answer: "owned", letters: ["w", "e", "d", "n", "o"] },
            { answer: "by", letters: ["y", "b"] },
            { answer: "them", letters: ["e", "m", "t", "h"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "It was strangely liberating",
          speakWhenDoneTr: "Tuhaf biçimde özgürleştiriciydi.",
          words: [
            { answer: "it", letters: ["t", "i"] },
            { answer: "was", letters: ["a", "w", "s"] },
            {
              answer: "strangely",
              letters: ["e", "a", "n", "t", "g", "r", "y", "s", "l"],
            },
            {
              answer: "liberating",
              letters: ["e", "t", "i", "i", "a", "n", "l", "r", "b", "g"],
            },
          ],
        },
      ],
    },
  },
  {
    id: "b2-speaking-a-guest-on-the-podcast",
    level: "B2",
    title: "Podcast Söyleşisi",
    titleEn: "A Guest on the Podcast",
    summaryTr: "Başarısızlıktan öğrenilenleri anlatan bir söyleşi.",
    glossary: {
      consider: "düşünmek",
      mainly: "esas olarak",
      means: "(by all means) elbette",
      mistake: "(mistake for) karıştırmak",
      refusals: "ret cevapları",
      regardless: "yine de",
      rejected: "reddedildi",
      stubbornness: "inatçılık",
      yet: "ama, yine de",
    },
    model: {
      contactName: "Host Julian",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "18:26",
          text: "You've written six novels, yet the first five were rejected. What kept you going?",
          textTr:
            "Altı roman yazdınız ama ilk beşi reddedildi. Sizi ayakta tutan neydi?",
        },
        {
          id: "m2",
          sender: "me",
          time: "18:28",
          text: "Stubbornness, mainly. And a drawer full of polite refusals to prove people wrong.",
          textTr:
            "Esas olarak inatçılık. Bir de insanları haksız çıkarmak için bir çekmece dolusu kibar ret mektubu.",
        },
        {
          id: "m3",
          sender: "them",
          time: "18:29",
          text: "Did you ever consider doing something else?",
          textTr: "Hiç başka bir şey yapmayı düşündünüz mü?",
        },
        {
          id: "m4",
          sender: "me",
          time: "18:30",
          text: "Every Monday morning! But I kept returning to my desk regardless.",
          textTr: "Her pazartesi sabahı! Ama yine de hep masama döndüm.",
        },
        {
          id: "m5",
          sender: "them",
          time: "18:31",
          text: "What would you say to listeners who feel like giving up?",
          textTr: "Vazgeçmek isteyen dinleyicilere ne söylerdiniz?",
        },
        {
          id: "m6",
          sender: "me",
          time: "18:33",
          text: "Take a break by all means, but don't mistake tiredness for failure.",
          textTr:
            "Elbette ara verin ama yorgunluğu başarısızlıkla karıştırmayın.",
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
            prompt: "What has failure taught you?",
            promptTr: "Başarısızlık sana ne öğretti?",
          },
          {
            id: "p2",
            prompt: "Are you stubborn or flexible?",
            promptTr: "İnatçı mısın, esnek mi?",
          },
          {
            id: "p3",
            prompt: "Describe a person who never gives up.",
            promptTr: "Asla vazgeçmeyen birini anlat.",
          },
          {
            id: "p4",
            prompt: "What would your own podcast be about?",
            promptTr: "Kendi podcast'in ne hakkında olurdu?",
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
            prompt: "Interview an imaginary famous guest.",
            promptTr: "Hayalî ünlü bir konukla söyleşi yap.",
          },
          {
            id: "b2",
            prompt: "Motivate listeners in two minutes.",
            promptTr: "İki dakikada dinleyicileri motive et.",
          },
          {
            id: "b3",
            prompt: "Talk about a rejection you have experienced.",
            promptTr: "Yaşadığın bir reddedilmeyi anlat.",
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
            prompt: "Is talent or persistence more important?",
            promptTr: "Yetenek mi, azim mi daha önemli?",
          },
          {
            id: "c2",
            prompt: "When is it right to give up?",
            promptTr: "Vazgeçmek ne zaman doğrudur?",
          },
          {
            id: "c3",
            prompt: "Do you prefer podcasts or radio?",
            promptTr: "Podcast mi, radyo mu tercih edersin?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Do not mistake tiredness for failure",
          speakWhenDoneTr: "Yorgunluğu başarısızlıkla karıştırma.",
          words: [
            { answer: "do", letters: ["o", "d"] },
            { answer: "not", letters: ["o", "t", "n"] },
            { answer: "mistake", letters: ["m", "e", "t", "k", "a", "i", "s"] },
            {
              answer: "tiredness",
              letters: ["s", "i", "n", "t", "r", "s", "e", "e", "d"],
            },
            { answer: "for", letters: ["f", "r", "o"] },
            { answer: "failure", letters: ["l", "i", "f", "e", "u", "a", "r"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "I kept returning to my desk",
          speakWhenDoneTr: "Hep masama geri döndüm.",
          words: [
            { answer: "i", letters: ["i"] },
            { answer: "kept", letters: ["p", "t", "e", "k"] },
            {
              answer: "returning",
              letters: ["r", "u", "n", "t", "i", "e", "g", "r", "n"],
            },
            { answer: "to", letters: ["o", "t"] },
            { answer: "my", letters: ["y", "m"] },
            { answer: "desk", letters: ["e", "d", "k", "s"] },
          ],
        },
      ],
    },
  },
];
