import type { SpeakingSection } from "@/data/speakings/types";

export const b1SpeakingSections: SpeakingSection[] = [
  {
    id: "b1-speaking-thinking-about-a-career-change",
    level: "B1",
    title: "İş Değiştirme Kararı",
    titleEn: "Thinking About a Career Change",
    summaryTr: "İşten ayrılma fikrinin artı ve eksilerini konuşma.",
    glossary: {
      advice: "tavsiye",
      quit: "istifa etmek",
      sensible: "mantıklı",
      spend: "(zaman) geçirmek",
      update: "güncellemek",
      worried: "endişeli",
    },
    model: {
      contactName: "Ryan",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "17:35",
          text: "You look worried. Is everything all right at work?",
          textTr: "Endişeli görünüyorsun. İşte her şey yolunda mı?",
        },
        {
          id: "m2",
          sender: "me",
          time: "17:36",
          text: "Not really. I've been thinking about leaving my job for months.",
          textTr: "Pek değil. Aylardır işimden ayrılmayı düşünüyorum.",
        },
        {
          id: "m3",
          sender: "them",
          time: "17:37",
          text: "Why? I thought you enjoyed working there.",
          textTr: "Neden? Orada çalışmayı sevdiğini sanıyordum.",
        },
        {
          id: "m4",
          sender: "me",
          time: "17:39",
          text: "I used to, but now I spend all day answering emails.",
          textTr:
            "Eskiden severdim ama şimdi bütün günü e-postalara cevap vererek geçiriyorum.",
        },
        {
          id: "m5",
          sender: "them",
          time: "17:41",
          text: "If I were you, I'd find something new before I quit.",
          textTr: "Yerinde olsam, istifa etmeden önce yeni bir şey bulurdum.",
        },
        {
          id: "m6",
          sender: "me",
          time: "17:43",
          text: "That's sensible advice. I'll update my CV this weekend.",
          textTr:
            "Bu mantıklı bir tavsiye. Hafta sonu öz geçmişimi güncelleyeceğim.",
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
            prompt: "Have you ever changed your job or school?",
            promptTr: "Hiç işini veya okulunu değiştirdin mi?",
          },
          {
            id: "p2",
            prompt: "What would make you leave a job?",
            promptTr: "Bir işten ayrılmana ne sebep olur?",
          },
          {
            id: "p3",
            prompt: "Is a high salary more important than an interesting job?",
            promptTr: "Yüksek maaş, ilginç bir işten daha mı önemli?",
          },
          {
            id: "p4",
            prompt: "What did you use to dream of becoming?",
            promptTr: "Eskiden ne olmayı hayal ederdin?",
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
            prompt: "Advise a friend who hates their job.",
            promptTr: "İşinden nefret eden bir arkadaşına tavsiye ver.",
          },
          {
            id: "b2",
            prompt: "Tell your boss politely that you are leaving.",
            promptTr: "Patronuna işten ayrılacağını kibarca söyle.",
          },
          {
            id: "b3",
            prompt: "Describe the perfect working day.",
            promptTr: "Mükemmel bir iş gününü tarif et.",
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
            prompt: "Would you like to work for yourself?",
            promptTr: "Kendi işinin sahibi olmak ister misin?",
          },
          {
            id: "c2",
            prompt: "Which jobs will disappear in the future?",
            promptTr: "Gelecekte hangi meslekler yok olacak?",
          },
          {
            id: "c3",
            prompt: "Should people keep one job for life?",
            promptTr: "İnsanlar ömür boyu tek bir işte mi çalışmalı?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "I have been thinking about leaving my job",
          speakWhenDoneTr: "İşimden ayrılmayı düşünüyorum.",
          words: [
            { answer: "i", letters: ["i"] },
            { answer: "have", letters: ["v", "a", "h", "e"] },
            { answer: "been", letters: ["n", "e", "e", "b"] },
            {
              answer: "thinking",
              letters: ["i", "h", "t", "k", "n", "i", "g", "n"],
            },
            { answer: "about", letters: ["a", "o", "b", "u", "t"] },
            { answer: "leaving", letters: ["a", "e", "i", "l", "v", "n", "g"] },
            { answer: "my", letters: ["y", "m"] },
            { answer: "job", letters: ["b", "o", "j"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "If I were you I would find something new",
          speakWhenDoneTr: "Yerinde olsam yeni bir şey bulurdum.",
          words: [
            { answer: "if", letters: ["f", "i"] },
            { answer: "i", letters: ["i"] },
            { answer: "were", letters: ["e", "w", "r", "e"] },
            { answer: "you", letters: ["u", "o", "y"] },
            { answer: "i", letters: ["i"] },
            { answer: "would", letters: ["d", "l", "o", "u", "w"] },
            { answer: "find", letters: ["d", "i", "n", "f"] },
            {
              answer: "something",
              letters: ["o", "t", "n", "i", "g", "m", "s", "h", "e"],
            },
            { answer: "new", letters: ["e", "n", "w"] },
          ],
        },
      ],
    },
  },
  {
    id: "b1-speaking-missing-a-flight",
    level: "B1",
    title: "Kaçırılan Uçuş",
    titleEn: "Missing a Flight",
    summaryTr: "Kaçırılan uçuş için çözüm bulma.",
    glossary: {
      accident: "kaza",
      avoid: "kaçınmak",
      fault: "hata, suç",
      fee: "ücret",
      missed: "kaçırdım",
      motorway: "otoyol",
      stuck: "sıkışıp kalmış",
    },
    model: {
      contactName: "Airline Desk",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "me",
          time: "12:21",
          text: "Excuse me, I've just missed my flight to Lisbon.",
          textTr: "Affedersiniz, Lizbon uçağımı az önce kaçırdım.",
        },
        {
          id: "m2",
          sender: "them",
          time: "12:22",
          text: "I'm sorry to hear that. What happened?",
          textTr: "Bunu duyduğuma üzüldüm. Ne oldu?",
        },
        {
          id: "m3",
          sender: "me",
          time: "12:23",
          text: "There was an accident on the motorway, so I was stuck in traffic.",
          textTr: "Otoyolda kaza vardı, bu yüzden trafikte kaldım.",
        },
        {
          id: "m4",
          sender: "them",
          time: "12:24",
          text: "I see. There's another flight tonight, but you'll have to pay a fee.",
          textTr:
            "Anlıyorum. Bu gece başka bir uçuş var ama bir ücret ödemeniz gerekecek.",
        },
        {
          id: "m5",
          sender: "me",
          time: "12:25",
          text: "Is there any way to avoid the fee? It wasn't my fault.",
          textTr: "Ücreti ödememenin bir yolu var mı? Benim hatam değildi.",
        },
        {
          id: "m6",
          sender: "them",
          time: "12:26",
          text: "Let me speak to my manager and see what we can do.",
          textTr: "Müdürümle konuşup ne yapabileceğimize bakayım.",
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
            prompt: "Have you ever missed a bus, train or flight?",
            promptTr: "Hiç otobüs, tren veya uçak kaçırdın mı?",
          },
          {
            id: "p2",
            prompt: "How early do you get to the airport?",
            promptTr: "Havaalanına ne kadar erken gidersin?",
          },
          {
            id: "p3",
            prompt: "What was your most stressful journey?",
            promptTr: "En stresli yolculuğun hangisiydi?",
          },
          {
            id: "p4",
            prompt: "How do you stay calm when things go wrong?",
            promptTr: "İşler ters gittiğinde nasıl sakin kalırsın?",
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
            prompt: "Explain to your boss why you are late.",
            promptTr: "Patronuna neden geç kaldığını açıkla.",
          },
          {
            id: "b2",
            prompt: "Your flight is cancelled. Talk to the airline.",
            promptTr: "Uçuşun iptal edildi. Hava yoluyla konuş.",
          },
          {
            id: "b3",
            prompt: "Tell a story about a journey that went wrong.",
            promptTr: "Ters giden bir yolculuğu hikâye et.",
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
            prompt: "Should airlines pay passengers for delays?",
            promptTr:
              "Hava yolları gecikmeler için yolculara ödeme yapmalı mı?",
          },
          {
            id: "c2",
            prompt: "Do you plan trips carefully or at the last minute?",
            promptTr: "Gezilerini özenle mi, son dakikada mı planlarsın?",
          },
          {
            id: "c3",
            prompt: "What do you do while waiting at an airport?",
            promptTr: "Havaalanında beklerken ne yaparsın?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "I was stuck in traffic for two hours",
          speakWhenDoneTr: "İki saat trafikte sıkışıp kaldım.",
          words: [
            { answer: "i", letters: ["i"] },
            { answer: "was", letters: ["w", "s", "a"] },
            { answer: "stuck", letters: ["c", "u", "s", "k", "t"] },
            { answer: "in", letters: ["n", "i"] },
            { answer: "traffic", letters: ["r", "a", "c", "f", "t", "f", "i"] },
            { answer: "for", letters: ["r", "o", "f"] },
            { answer: "two", letters: ["t", "o", "w"] },
            { answer: "hours", letters: ["u", "h", "s", "o", "r"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Is there any way to avoid the fee",
          speakWhenDoneTr: "Ücreti ödememenin bir yolu var mı?",
          words: [
            { answer: "is", letters: ["s", "i"] },
            { answer: "there", letters: ["t", "e", "e", "r", "h"] },
            { answer: "any", letters: ["a", "y", "n"] },
            { answer: "way", letters: ["a", "w", "y"] },
            { answer: "to", letters: ["o", "t"] },
            { answer: "avoid", letters: ["v", "i", "o", "a", "d"] },
            { answer: "the", letters: ["t", "e", "h"] },
            { answer: "fee", letters: ["e", "f", "e"] },
          ],
        },
      ],
    },
  },
  {
    id: "b1-speaking-a-break-from-social-media",
    level: "B1",
    title: "Sosyal Medya Molası",
    titleEn: "A Break from Social Media",
    summaryTr: "Sosyal medya kullanımını azaltma hakkında sohbet.",
    glossary: {
      bored: "sıkılmış",
      deleted: "sildim",
      realised: "fark ettim",
      reply: "cevap vermek",
      seriously: "ciddi misin",
      wasting: "boşa harcama",
    },
    model: {
      contactName: "Jake",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "16:38",
          text: "I sent you a funny video. Why didn't you reply?",
          textTr: "Sana komik bir video gönderdim. Neden cevap vermedin?",
        },
        {
          id: "m2",
          sender: "me",
          time: "16:39",
          text: "Sorry! I deleted all my social media apps last week.",
          textTr:
            "Pardon! Geçen hafta bütün sosyal medya uygulamalarımı sildim.",
        },
        {
          id: "m3",
          sender: "them",
          time: "16:40",
          text: "Seriously? What made you do that?",
          textTr: "Ciddi misin? Bunu neden yaptın?",
        },
        {
          id: "m4",
          sender: "me",
          time: "16:42",
          text: "I realised I was wasting three hours a day on my phone.",
          textTr: "Telefonda günde üç saat boşa harcadığımı fark ettim.",
        },
        {
          id: "m5",
          sender: "them",
          time: "16:44",
          text: "And how do you feel now?",
          textTr: "Peki şimdi nasıl hissediyorsun?",
        },
        {
          id: "m6",
          sender: "me",
          time: "16:46",
          text: "I was bored at first, but I'm sleeping much better.",
          textTr: "Başta sıkıldım ama çok daha iyi uyuyorum.",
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
            prompt: "How much time do you spend on social media?",
            promptTr: "Sosyal medyada ne kadar zaman geçiriyorsun?",
          },
          {
            id: "p2",
            prompt: "Which app could you not live without?",
            promptTr: "Hangi uygulama olmadan yapamazsın?",
          },
          {
            id: "p3",
            prompt: "What are the good sides of social media?",
            promptTr: "Sosyal medyanın iyi yanları neler?",
          },
          {
            id: "p4",
            prompt: "Have you ever deleted an app to save time?",
            promptTr: "Zaman kazanmak için hiç uygulama sildin mi?",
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
            prompt: "Persuade a friend to spend a day without a phone.",
            promptTr: "Bir arkadaşını telefonsuz bir gün geçirmeye ikna et.",
          },
          {
            id: "b2",
            prompt: "Describe your life before smartphones.",
            promptTr: "Akıllı telefonlardan önceki hayatını anlat.",
          },
          {
            id: "b3",
            prompt: "Give advice to a parent about children and phones.",
            promptTr:
              "Bir ebeveyne çocuklar ve telefonlar hakkında tavsiye ver.",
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
            prompt: "Do people show their real lives online?",
            promptTr: "İnsanlar internette gerçek hayatlarını mı gösterir?",
          },
          {
            id: "c2",
            prompt: "At what age should children have a phone?",
            promptTr: "Çocukların kaç yaşında telefonu olmalı?",
          },
          {
            id: "c3",
            prompt: "How do you usually get the news?",
            promptTr: "Haberleri genelde nasıl alırsın?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "I was wasting too much time on my phone",
          speakWhenDoneTr: "Telefonumda çok fazla zaman harcıyordum.",
          words: [
            { answer: "i", letters: ["i"] },
            { answer: "was", letters: ["s", "a", "w"] },
            { answer: "wasting", letters: ["i", "s", "w", "g", "n", "a", "t"] },
            { answer: "too", letters: ["o", "t", "o"] },
            { answer: "much", letters: ["m", "h", "u", "c"] },
            { answer: "time", letters: ["m", "e", "i", "t"] },
            { answer: "on", letters: ["n", "o"] },
            { answer: "my", letters: ["y", "m"] },
            { answer: "phone", letters: ["h", "p", "n", "e", "o"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "What made you delete the app",
          speakWhenDoneTr: "Uygulamayı silmene ne sebep oldu?",
          words: [
            { answer: "what", letters: ["a", "w", "t", "h"] },
            { answer: "made", letters: ["a", "d", "m", "e"] },
            { answer: "you", letters: ["o", "y", "u"] },
            { answer: "delete", letters: ["l", "e", "e", "e", "t", "d"] },
            { answer: "the", letters: ["e", "t", "h"] },
            { answer: "app", letters: ["p", "p", "a"] },
          ],
        },
      ],
    },
  },
  {
    id: "b1-speaking-talking-to-a-flatmate",
    level: "B1",
    title: "Ev Arkadaşıyla Konuşma",
    titleEn: "Talking to a Flatmate",
    summaryTr: "Ev işleri konusunda nazikçe anlaşmaya varma.",
    glossary: {
      care: "(take care of) ilgilenmek",
      dishes: "bulaşıklar",
      exams: "sınavlar",
      rubbish: "çöp",
      tired: "bıkmış, yorgun",
    },
    model: {
      contactName: "Kaan",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "me",
          time: "16:12",
          text: "Kaan, have you got a minute? I'd like to talk about the kitchen.",
          textTr:
            "Kaan, bir dakikan var mı? Mutfak hakkında konuşmak istiyorum.",
        },
        {
          id: "m2",
          sender: "them",
          time: "16:13",
          text: "Sure. Is something wrong?",
          textTr: "Tabii. Bir sorun mu var?",
        },
        {
          id: "m3",
          sender: "me",
          time: "16:15",
          text: "I've washed the dishes every night this week, and I'm a bit tired of it.",
          textTr:
            "Bu hafta her gece bulaşıkları ben yıkadım ve bundan biraz yoruldum.",
        },
        {
          id: "m4",
          sender: "them",
          time: "16:16",
          text: "You're right, I'm sorry. I've been really busy with my exams.",
          textTr: "Haklısın, özür dilerim. Sınavlarımla çok meşguldüm.",
        },
        {
          id: "m5",
          sender: "me",
          time: "16:18",
          text: "I understand. How about making a simple plan?",
          textTr: "Anlıyorum. Basit bir plan yapmaya ne dersin?",
        },
        {
          id: "m6",
          sender: "them",
          time: "16:20",
          text: "Good idea. I'll do the dishes, and you can take care of the rubbish.",
          textTr:
            "İyi fikir. Bulaşıkları ben yıkarım, sen de çöple ilgilenirsin.",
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
            prompt: "Who does the housework in your home?",
            promptTr: "Evinde ev işlerini kim yapar?",
          },
          {
            id: "p2",
            prompt: "Which housework do you hate most?",
            promptTr: "En çok hangi ev işinden nefret edersin?",
          },
          {
            id: "p3",
            prompt: "What makes a good flatmate?",
            promptTr: "İyi bir ev arkadaşı nasıl olur?",
          },
          {
            id: "p4",
            prompt: "How do you solve problems with people you live with?",
            promptTr: "Birlikte yaşadığın insanlarla sorunları nasıl çözersin?",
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
            prompt: "Ask a flatmate to be quieter at night.",
            promptTr: "Ev arkadaşından geceleri daha sessiz olmasını iste.",
          },
          {
            id: "b2",
            prompt: "Make a housework plan with your family.",
            promptTr: "Ailenle ev işi planı yap.",
          },
          {
            id: "b3",
            prompt: "Apologise for leaving the flat dirty.",
            promptTr: "Daireyi kirli bıraktığın için özür dile.",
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
            prompt: "Should children do housework?",
            promptTr: "Çocuklar ev işi yapmalı mı?",
          },
          {
            id: "c2",
            prompt: "Is living with friends a good idea?",
            promptTr: "Arkadaşlarla yaşamak iyi bir fikir mi?",
          },
          {
            id: "c3",
            prompt: "Do you say it directly when something annoys you?",
            promptTr: "Bir şey seni rahatsız ettiğinde doğrudan söyler misin?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "How about making a simple plan",
          speakWhenDoneTr: "Basit bir plan yapmaya ne dersin?",
          words: [
            { answer: "how", letters: ["o", "w", "h"] },
            { answer: "about", letters: ["b", "a", "t", "o", "u"] },
            { answer: "making", letters: ["n", "k", "a", "i", "g", "m"] },
            { answer: "a", letters: ["a"] },
            { answer: "simple", letters: ["s", "m", "l", "e", "i", "p"] },
            { answer: "plan", letters: ["n", "a", "l", "p"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "I have washed the dishes every night",
          speakWhenDoneTr: "Her gece bulaşıkları yıkadım.",
          words: [
            { answer: "i", letters: ["i"] },
            { answer: "have", letters: ["h", "v", "e", "a"] },
            { answer: "washed", letters: ["d", "a", "e", "w", "h", "s"] },
            { answer: "the", letters: ["h", "e", "t"] },
            { answer: "dishes", letters: ["e", "h", "s", "d", "s", "i"] },
            { answer: "every", letters: ["r", "e", "y", "e", "v"] },
            { answer: "night", letters: ["h", "n", "t", "g", "i"] },
          ],
        },
      ],
    },
  },
  {
    id: "b1-speaking-culture-shock",
    level: "B1",
    title: "Kültür Şoku",
    titleEn: "Culture Shock",
    summaryTr: "Başka bir ülkede yaşarken karşılaşılan farklılıklar.",
    glossary: {
      although: "-e rağmen, olsa da",
      completely: "tamamen",
      embarrassing: "utanç verici",
      once: "bir keresinde",
      silent: "sessiz",
      surprised: "şaşırttı",
    },
    model: {
      contactName: "Mateo",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "13:19",
          text: "You lived in Japan for a year, didn't you?",
          textTr: "Bir yıl Japonya'da yaşadın, değil mi?",
        },
        {
          id: "m2",
          sender: "me",
          time: "13:21",
          text: "Yes. It was wonderful, although the first month was hard.",
          textTr: "Evet. İlk ay zor olsa da harikaydı.",
        },
        {
          id: "m3",
          sender: "them",
          time: "13:22",
          text: "What surprised you the most?",
          textTr: "Seni en çok ne şaşırttı?",
        },
        {
          id: "m4",
          sender: "me",
          time: "13:24",
          text: "The trains were completely silent. Nobody talked on the phone.",
          textTr: "Trenler tamamen sessizdi. Kimse telefonla konuşmuyordu.",
        },
        {
          id: "m5",
          sender: "them",
          time: "13:26",
          text: "Did you ever do something embarrassing?",
          textTr: "Hiç utanç verici bir şey yaptın mı?",
        },
        {
          id: "m6",
          sender: "me",
          time: "13:27",
          text: "Yes, I once walked into a house with my shoes on!",
          textTr: "Evet, bir keresinde bir eve ayakkabılarımla girdim!",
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
            prompt: "What would surprise a visitor to your country?",
            promptTr: "Ülkene gelen bir ziyaretçiyi ne şaşırtır?",
          },
          {
            id: "p2",
            prompt: "What should visitors never do in your country?",
            promptTr: "Ziyaretçiler ülkende neyi asla yapmamalı?",
          },
          {
            id: "p3",
            prompt: "Would you like to live abroad?",
            promptTr: "Yurt dışında yaşamak ister misin?",
          },
          {
            id: "p4",
            prompt: "Which culture interests you?",
            promptTr: "Hangi kültür ilgini çekiyor?",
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
            prompt: "Explain a custom from your country.",
            promptTr: "Ülkenden bir âdeti açıkla.",
          },
          {
            id: "b2",
            prompt: "Give advice to someone moving to your city.",
            promptTr: "Şehrine taşınan birine tavsiye ver.",
          },
          {
            id: "b3",
            prompt: "Talk about an embarrassing moment.",
            promptTr: "Utandığın bir anı anlat.",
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
            prompt: "What would you miss about your country?",
            promptTr: "Ülkenle ilgili neyi özlerdin?",
          },
          {
            id: "c2",
            prompt: "How do people greet each other in your country?",
            promptTr: "Ülkende insanlar birbirini nasıl selamlar?",
          },
          {
            id: "c3",
            prompt: "Is it important to learn the local language?",
            promptTr: "Yerel dili öğrenmek önemli mi?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Nobody talked on the phone",
          speakWhenDoneTr: "Kimse telefonla konuşmadı.",
          words: [
            { answer: "nobody", letters: ["y", "o", "b", "d", "o", "n"] },
            { answer: "talked", letters: ["e", "l", "d", "k", "t", "a"] },
            { answer: "on", letters: ["n", "o"] },
            { answer: "the", letters: ["h", "t", "e"] },
            { answer: "phone", letters: ["p", "n", "e", "o", "h"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "What surprised you the most",
          speakWhenDoneTr: "Seni en çok ne şaşırttı?",
          words: [
            { answer: "what", letters: ["h", "a", "w", "t"] },
            {
              answer: "surprised",
              letters: ["d", "e", "s", "u", "r", "i", "p", "s", "r"],
            },
            { answer: "you", letters: ["o", "y", "u"] },
            { answer: "the", letters: ["t", "e", "h"] },
            { answer: "most", letters: ["t", "o", "s", "m"] },
          ],
        },
      ],
    },
  },
  {
    id: "b1-speaking-training-for-a-marathon",
    level: "B1",
    title: "Maraton Hazırlığı",
    titleEn: "Training for a Marathon",
    summaryTr: "Hedef belirleme ve motivasyon üzerine konuşma.",
    glossary: {
      further: "daha uzağa",
      gave: "(gave up) vazgeçti",
      honest: "(to be honest) açıkçası",
      nearly: "neredeyse",
      promised: "söz verdi",
      race: "yarış",
      training: "antrenman",
    },
    model: {
      contactName: "Coach Steve",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "12:26",
          text: "How is your training going? The race is only six weeks away.",
          textTr: "Antrenmanın nasıl gidiyor? Yarışa sadece altı hafta kaldı.",
        },
        {
          id: "m2",
          sender: "me",
          time: "12:27",
          text: "To be honest, I nearly gave up yesterday.",
          textTr: "Açıkçası dün neredeyse vazgeçiyordum.",
        },
        {
          id: "m3",
          sender: "them",
          time: "12:29",
          text: "That's normal. Everybody feels like that sometimes.",
          textTr: "Bu normal. Bazen herkes böyle hisseder.",
        },
        {
          id: "m4",
          sender: "me",
          time: "12:30",
          text: "My legs hurt, and I can't run further than fifteen kilometres.",
          textTr:
            "Bacaklarım ağrıyor ve on beş kilometreden fazla koşamıyorum.",
        },
        {
          id: "m5",
          sender: "them",
          time: "12:31",
          text: "Slow down and rest for two days. Then try again.",
          textTr: "Yavaşla ve iki gün dinlen. Sonra tekrar dene.",
        },
        {
          id: "m6",
          sender: "me",
          time: "12:32",
          text: "All right. I've promised my dad that I'll finish it.",
          textTr: "Peki. Babama yarışı bitireceğime söz verdim.",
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
            prompt: "What goal are you working towards?",
            promptTr: "Hangi hedef için çalışıyorsun?",
          },
          {
            id: "p2",
            prompt: "When did you last want to give up?",
            promptTr: "En son ne zaman vazgeçmek istedin?",
          },
          {
            id: "p3",
            prompt: "Who encourages you when things are hard?",
            promptTr: "Zor zamanlarda seni kim cesaretlendirir?",
          },
          {
            id: "p4",
            prompt: "What is your proudest achievement?",
            promptTr: "En gurur duyduğun başarın nedir?",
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
            prompt: "Encourage a friend who wants to give up.",
            promptTr: "Vazgeçmek isteyen bir arkadaşını cesaretlendir.",
          },
          {
            id: "b2",
            prompt: "Describe how you prepared for something difficult.",
            promptTr: "Zor bir şeye nasıl hazırlandığını anlat.",
          },
          {
            id: "b3",
            prompt: "Set yourself a goal for next month.",
            promptTr: "Gelecek ay için kendine bir hedef koy.",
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
            prompt: "Would you ever run a marathon?",
            promptTr: "Hiç maraton koşar mıydın?",
          },
          {
            id: "c2",
            prompt: "Is it better to train alone or in a group?",
            promptTr: "Yalnız mı, grupla mı çalışmak daha iyi?",
          },
          {
            id: "c3",
            prompt: "Do you usually keep your promises to yourself?",
            promptTr: "Kendine verdiğin sözleri genelde tutar mısın?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "I nearly gave up yesterday",
          speakWhenDoneTr: "Dün neredeyse vazgeçiyordum.",
          words: [
            { answer: "i", letters: ["i"] },
            { answer: "nearly", letters: ["a", "e", "y", "r", "l", "n"] },
            { answer: "gave", letters: ["e", "a", "g", "v"] },
            { answer: "up", letters: ["p", "u"] },
            {
              answer: "yesterday",
              letters: ["y", "s", "r", "e", "t", "e", "d", "y", "a"],
            },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "I promised my dad that I would finish",
          speakWhenDoneTr: "Babama bitireceğime söz verdim.",
          words: [
            { answer: "i", letters: ["i"] },
            {
              answer: "promised",
              letters: ["o", "m", "r", "i", "e", "d", "s", "p"],
            },
            { answer: "my", letters: ["y", "m"] },
            { answer: "dad", letters: ["d", "d", "a"] },
            { answer: "that", letters: ["a", "t", "t", "h"] },
            { answer: "i", letters: ["i"] },
            { answer: "would", letters: ["d", "w", "l", "o", "u"] },
            { answer: "finish", letters: ["i", "f", "n", "s", "i", "h"] },
          ],
        },
      ],
    },
  },
  {
    id: "b1-speaking-calling-customer-service",
    level: "B1",
    title: "Şikâyet Telefonu",
    titleEn: "Calling Customer Service",
    summaryTr: "Geciken bir sipariş için müşteri hizmetlerini arama.",
    glossary: {
      apologise: "özür dilemek",
      delay: "gecikme",
      delivered: "teslim edilmiş",
      delivery: "teslimat",
      either: "ya … ya da",
      ordered: "sipariş ettim",
      refund: "para iadesi",
      warehouse: "depo",
    },
    model: {
      contactName: "Customer Service",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "18:15",
          text: "Thank you for calling. How can I help you today?",
          textTr:
            "Aradığınız için teşekkürler. Bugün size nasıl yardımcı olabilirim?",
        },
        {
          id: "m2",
          sender: "me",
          time: "18:16",
          text: "I ordered a desk two weeks ago, and it still hasn't arrived.",
          textTr: "İki hafta önce bir masa sipariş ettim ve hâlâ gelmedi.",
        },
        {
          id: "m3",
          sender: "them",
          time: "18:17",
          text: "I apologise for the delay. Could you give me your surname?",
          textTr: "Gecikme için özür dilerim. Soyadınızı söyler misiniz?",
        },
        {
          id: "m4",
          sender: "me",
          time: "18:19",
          text: "It's Aydin. I was told it would be delivered last Thursday.",
          textTr: "Aydın. Geçen perşembe teslim edileceği söylenmişti.",
        },
        {
          id: "m5",
          sender: "them",
          time: "18:21",
          text: "It seems the desk was sent to the wrong warehouse.",
          textTr: "Görünüşe göre masa yanlış depoya gönderilmiş.",
        },
        {
          id: "m6",
          sender: "me",
          time: "18:23",
          text: "In that case, I'd like either a new delivery date or a refund.",
          textTr:
            "O hâlde ya yeni bir teslimat tarihi ya da para iadesi istiyorum.",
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
            prompt: "When did you last complain about something?",
            promptTr: "En son ne zaman bir şeyden şikâyet ettin?",
          },
          {
            id: "p2",
            prompt: "Do you prefer to complain by phone or in writing?",
            promptTr:
              "Telefonla mı, yazılı olarak mı şikâyet etmeyi tercih edersin?",
          },
          {
            id: "p3",
            prompt: "What makes good customer service?",
            promptTr: "İyi müşteri hizmeti nasıl olur?",
          },
          {
            id: "p4",
            prompt: "Have you ever received the wrong item?",
            promptTr: "Hiç yanlış ürün aldın mı?",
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
            prompt: "Your internet has stopped working. Call the company.",
            promptTr: "İnternetin kesildi. Şirketi ara.",
          },
          {
            id: "b2",
            prompt: "You work in customer service. Calm an angry caller.",
            promptTr:
              "Müşteri hizmetlerinde çalışıyorsun. Kızgın bir arayanı sakinleştir.",
          },
          {
            id: "b3",
            prompt: "Ask for a refund for a bad hotel room.",
            promptTr: "Kötü bir otel odası için para iadesi iste.",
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
            prompt: "Is it worth complaining about small things?",
            promptTr: "Küçük şeyler için şikâyet etmeye değer mi?",
          },
          {
            id: "c2",
            prompt: "Do you trust online reviews?",
            promptTr: "İnternet yorumlarına güvenir misin?",
          },
          {
            id: "c3",
            prompt: "How long would you wait on the phone?",
            promptTr: "Telefonda ne kadar beklerdin?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "My order still has not arrived",
          speakWhenDoneTr: "Siparişim hâlâ gelmedi.",
          words: [
            { answer: "my", letters: ["y", "m"] },
            { answer: "order", letters: ["r", "e", "d", "o", "r"] },
            { answer: "still", letters: ["l", "l", "s", "i", "t"] },
            { answer: "has", letters: ["a", "s", "h"] },
            { answer: "not", letters: ["o", "t", "n"] },
            { answer: "arrived", letters: ["a", "d", "e", "v", "r", "i", "r"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "I would like a refund please",
          speakWhenDoneTr: "Para iadesi istiyorum, lütfen.",
          words: [
            { answer: "i", letters: ["i"] },
            { answer: "would", letters: ["d", "w", "l", "o", "u"] },
            { answer: "like", letters: ["k", "i", "e", "l"] },
            { answer: "a", letters: ["a"] },
            { answer: "refund", letters: ["u", "f", "d", "n", "e", "r"] },
            { answer: "please", letters: ["l", "e", "a", "p", "s", "e"] },
          ],
        },
      ],
    },
  },
  {
    id: "b1-speaking-rockys-big-adventure",
    level: "B1",
    title: "Rocky'nin Büyük Macerası",
    titleEn: "Rocky's Big Adventure",
    summaryTr: "Geçmişte yaşanan bir olayı hikâye gibi anlatma.",
    glossary: {
      believe: "inanmak",
      bet: "(I bet) eminim",
      climbed: "tırmandı",
      ladder: "taşınabilir merdiven",
      neighbour: "komşu",
      roof: "çatı",
    },
    model: {
      contactName: "Ömer",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "08:02",
          text: "You won't believe what happened while you were away!",
          textTr: "Sen yokken ne olduğuna inanamayacaksın!",
        },
        {
          id: "m2",
          sender: "me",
          time: "08:03",
          text: "What? Please tell me Rocky is all right.",
          textTr: "Ne oldu? Lütfen Rocky'nin iyi olduğunu söyle.",
        },
        {
          id: "m3",
          sender: "them",
          time: "08:05",
          text: "He's fine now. He climbed onto the roof and couldn't get down.",
          textTr: "Şimdi iyi. Çatıya tırmandı ve aşağı inemedi.",
        },
        {
          id: "m4",
          sender: "me",
          time: "08:06",
          text: "Oh no! How long was he up there?",
          textTr: "Olamaz! Orada ne kadar kaldı?",
        },
        {
          id: "m5",
          sender: "them",
          time: "08:07",
          text: "About two hours. In the end, a neighbour brought a ladder.",
          textTr: "Yaklaşık iki saat. Sonunda bir komşu merdiven getirdi.",
        },
        {
          id: "m6",
          sender: "me",
          time: "08:09",
          text: "I bet he was only interested in the birds!",
          textTr: "Eminim sadece kuşlarla ilgileniyordu!",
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
            prompt: "Tell a funny story about an animal.",
            promptTr: "Bir hayvanla ilgili komik bir hikâye anlat.",
          },
          {
            id: "p2",
            prompt: "What happened the last time you were really worried?",
            promptTr: "Gerçekten endişelendiğin son sefer ne oldu?",
          },
          {
            id: "p3",
            prompt: "Has a neighbour ever helped you?",
            promptTr: "Bir komşun sana hiç yardım etti mi?",
          },
          {
            id: "p4",
            prompt: "Are cats more independent than dogs?",
            promptTr: "Kediler köpeklerden daha mı bağımsızdır?",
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
            prompt: "Begin a story with: you won't believe this.",
            promptTr: "Bir hikâyeye şöyle başla: Buna inanmayacaksın.",
          },
          {
            id: "b2",
            prompt: "Tell bad news to a friend in a calm way.",
            promptTr: "Bir arkadaşına kötü bir haberi sakince ver.",
          },
          {
            id: "b3",
            prompt: "Thank a neighbour who helped you.",
            promptTr: "Sana yardım eden bir komşuna teşekkür et.",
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
            prompt: "What is the bravest thing you have done?",
            promptTr: "Yaptığın en cesur şey nedir?",
          },
          {
            id: "c2",
            prompt: "Are you afraid of heights?",
            promptTr: "Yükseklikten korkar mısın?",
          },
          {
            id: "c3",
            prompt: "Who looks after your home when you travel?",
            promptTr: "Seyahatteyken evine kim bakar?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "The cat could not get down",
          speakWhenDoneTr: "Kedi aşağı inemedi.",
          words: [
            { answer: "the", letters: ["h", "t", "e"] },
            { answer: "cat", letters: ["t", "c", "a"] },
            { answer: "could", letters: ["l", "d", "u", "c", "o"] },
            { answer: "not", letters: ["t", "o", "n"] },
            { answer: "get", letters: ["t", "g", "e"] },
            { answer: "down", letters: ["o", "n", "d", "w"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "In the end a neighbour helped us",
          speakWhenDoneTr: "Sonunda bir komşu bize yardım etti.",
          words: [
            { answer: "in", letters: ["n", "i"] },
            { answer: "the", letters: ["h", "e", "t"] },
            { answer: "end", letters: ["e", "d", "n"] },
            { answer: "a", letters: ["a"] },
            {
              answer: "neighbour",
              letters: ["e", "i", "o", "n", "h", "b", "u", "g", "r"],
            },
            { answer: "helped", letters: ["h", "l", "e", "e", "d", "p"] },
            { answer: "us", letters: ["s", "u"] },
          ],
        },
      ],
    },
  },
  {
    id: "b1-speaking-online-or-face-to-face",
    level: "B1",
    title: "Çevrimiçi mi, Yüz Yüze mi?",
    titleEn: "Online or Face to Face?",
    summaryTr: "Uzaktan eğitimle sınıf eğitimini karşılaştırma.",
    glossary: {
      chatting: "sohbet etme",
      concentrate: "odaklanmak",
      course: "kurs",
      especially: "özellikle",
      noisy: "gürültülü",
      prefer: "tercih etmek",
      saves: "tasarruf ettirir",
    },
    model: {
      contactName: "Paul",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "11:29",
          text: "Are you taking the course online or in the classroom?",
          textTr: "Kursu çevrimiçi mi, sınıfta mı alıyorsun?",
        },
        {
          id: "m2",
          sender: "me",
          time: "11:31",
          text: "Online. It saves me an hour of travelling every day.",
          textTr: "Çevrimiçi. Her gün bir saatlik yoldan tasarruf ettiriyor.",
        },
        {
          id: "m3",
          sender: "them",
          time: "11:33",
          text: "Don't you find it hard to concentrate at home?",
          textTr: "Evde odaklanmak sana zor gelmiyor mu?",
        },
        {
          id: "m4",
          sender: "me",
          time: "11:34",
          text: "Sometimes, especially when my neighbours are noisy.",
          textTr: "Bazen, özellikle komşularım gürültü yaptığında.",
        },
        {
          id: "m5",
          sender: "them",
          time: "11:35",
          text: "I prefer a real classroom because I need other people around me.",
          textTr:
            "Ben gerçek bir sınıfı tercih ederim çünkü etrafımda insanlara ihtiyacım var.",
        },
        {
          id: "m6",
          sender: "me",
          time: "11:36",
          text: "That's true. I do miss chatting during the breaks.",
          textTr: "Bu doğru. Molalarda sohbet etmeyi özlüyorum.",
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
            prompt: "Do you prefer learning online or in a classroom?",
            promptTr: "Çevrimiçi mi, sınıfta mı öğrenmeyi tercih edersin?",
          },
          {
            id: "p2",
            prompt: "Where do you concentrate best?",
            promptTr: "En iyi nerede odaklanırsın?",
          },
          {
            id: "p3",
            prompt: "What course would you like to take?",
            promptTr: "Hangi kursu almak istersin?",
          },
          {
            id: "p4",
            prompt: "What are the problems with online lessons?",
            promptTr: "Çevrimiçi derslerin sorunları neler?",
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
            prompt: "Persuade a friend to join a course with you.",
            promptTr: "Bir arkadaşını seninle kursa katılmaya ikna et.",
          },
          {
            id: "b2",
            prompt: "Describe the best lesson you have ever had.",
            promptTr: "Şimdiye kadarki en iyi dersini anlat.",
          },
          {
            id: "b3",
            prompt: "Explain how you study for an exam.",
            promptTr: "Sınava nasıl çalıştığını açıkla.",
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
            prompt: "Will schools need buildings in the future?",
            promptTr: "Gelecekte okulların binaya ihtiyacı olacak mı?",
          },
          {
            id: "c2",
            prompt: "Is a good teacher more important than a good book?",
            promptTr: "İyi bir öğretmen iyi bir kitaptan daha mı önemli?",
          },
          {
            id: "c3",
            prompt: "Can you learn a sport from videos?",
            promptTr: "Videolardan spor öğrenilebilir mi?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "It saves me an hour every day",
          speakWhenDoneTr: "Her gün bana bir saat kazandırıyor.",
          words: [
            { answer: "it", letters: ["t", "i"] },
            { answer: "saves", letters: ["v", "s", "e", "s", "a"] },
            { answer: "me", letters: ["e", "m"] },
            { answer: "an", letters: ["n", "a"] },
            { answer: "hour", letters: ["u", "o", "h", "r"] },
            { answer: "every", letters: ["y", "e", "r", "e", "v"] },
            { answer: "day", letters: ["y", "d", "a"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "I find it hard to concentrate at home",
          speakWhenDoneTr: "Evde odaklanmak bana zor geliyor.",
          words: [
            { answer: "i", letters: ["i"] },
            { answer: "find", letters: ["n", "i", "d", "f"] },
            { answer: "it", letters: ["t", "i"] },
            { answer: "hard", letters: ["d", "a", "r", "h"] },
            { answer: "to", letters: ["o", "t"] },
            {
              answer: "concentrate",
              letters: ["n", "a", "e", "t", "t", "o", "c", "n", "c", "e", "r"],
            },
            { answer: "at", letters: ["t", "a"] },
            { answer: "home", letters: ["h", "m", "e", "o"] },
          ],
        },
      ],
    },
  },
  {
    id: "b1-speaking-noise-from-next-door",
    level: "B1",
    title: "Komşunun Partisi",
    titleEn: "Noise from Next Door",
    summaryTr: "Gürültü sorununu kibarca dile getirme.",
    glossary: {
      bother: "rahatsız etmek",
      graduation: "mezuniyet",
      loud: "yüksek sesli",
      mind: "sakınca görmek",
      shift: "vardiya",
      spoil: "bozmak",
    },
    model: {
      contactName: "Mr Ross",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "me",
          time: "10:09",
          text: "Hi, Mr Ross. Sorry to bother you so late.",
          textTr:
            "Merhaba Bay Ross. Bu kadar geç rahatsız ettiğim için üzgünüm.",
        },
        {
          id: "m2",
          sender: "them",
          time: "10:10",
          text: "Not at all. What's the matter?",
          textTr: "Hiç sorun değil. Ne oldu?",
        },
        {
          id: "m3",
          sender: "me",
          time: "10:12",
          text: "Would you mind turning the music down? I have an early shift tomorrow.",
          textTr:
            "Müziği kısmanızın sakıncası var mı? Yarın erken vardiyam var.",
        },
        {
          id: "m4",
          sender: "them",
          time: "10:14",
          text: "Oh, I didn't realise it was so loud. It's my son's graduation party.",
          textTr:
            "Ah, bu kadar yüksek olduğunu fark etmedim. Oğlumun mezuniyet partisi.",
        },
        {
          id: "m5",
          sender: "me",
          time: "10:15",
          text: "Congratulations! I don't want to spoil it.",
          textTr: "Tebrikler! Partiyi bozmak istemem.",
        },
        {
          id: "m6",
          sender: "them",
          time: "10:17",
          text: "Don't worry. We'll close the windows and finish by midnight.",
          textTr:
            "Merak etmeyin. Pencereleri kapatır, gece yarısına kadar bitiririz.",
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
            prompt: "Have you ever had a problem with a neighbour?",
            promptTr: "Hiç bir komşunla sorun yaşadın mı?",
          },
          {
            id: "p2",
            prompt: "Are you a quiet neighbour?",
            promptTr: "Sessiz bir komşu musun?",
          },
          {
            id: "p3",
            prompt: "What noises annoy you?",
            promptTr: "Hangi sesler seni rahatsız eder?",
          },
          {
            id: "p4",
            prompt: "What time should parties finish?",
            promptTr: "Partiler saat kaçta bitmeli?",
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
            prompt: "Ask a stranger politely to stop doing something.",
            promptTr: "Bir yabancıdan bir şeyi bırakmasını kibarca iste.",
          },
          {
            id: "b2",
            prompt: "Your neighbour complains about you. Respond.",
            promptTr: "Komşun senden şikâyet ediyor. Yanıt ver.",
          },
          {
            id: "b3",
            prompt: "Ask for a favour with: would you mind.",
            promptTr: "Would you mind ile bir ricada bulun.",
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
            prompt: "Do you know your neighbours well?",
            promptTr: "Komşularını iyi tanır mısın?",
          },
          {
            id: "c2",
            prompt: "Is it better to speak or to write a note?",
            promptTr: "Konuşmak mı, not yazmak mı daha iyi?",
          },
          {
            id: "c3",
            prompt: "Would you rather live in a flat or a house?",
            promptTr: "Dairede mi, müstakil evde mi yaşamayı yeğlersin?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Would you mind turning the music down",
          speakWhenDoneTr: "Müziği kısmanızın sakıncası var mı?",
          words: [
            { answer: "would", letters: ["u", "d", "w", "o", "l"] },
            { answer: "you", letters: ["u", "y", "o"] },
            { answer: "mind", letters: ["d", "n", "i", "m"] },
            { answer: "turning", letters: ["n", "i", "u", "n", "g", "r", "t"] },
            { answer: "the", letters: ["e", "t", "h"] },
            { answer: "music", letters: ["c", "i", "m", "u", "s"] },
            { answer: "down", letters: ["n", "o", "w", "d"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "I did not realise it was so loud",
          speakWhenDoneTr: "Bu kadar yüksek olduğunu fark etmedim.",
          words: [
            { answer: "i", letters: ["i"] },
            { answer: "did", letters: ["d", "d", "i"] },
            { answer: "not", letters: ["o", "t", "n"] },
            { answer: "realise", letters: ["r", "a", "e", "s", "e", "l", "i"] },
            { answer: "it", letters: ["t", "i"] },
            { answer: "was", letters: ["a", "w", "s"] },
            { answer: "so", letters: ["o", "s"] },
            { answer: "loud", letters: ["d", "l", "u", "o"] },
          ],
        },
      ],
    },
  },
  {
    id: "b1-speaking-learning-to-save-money",
    level: "B1",
    title: "Bütçe Yapmak",
    titleEn: "Learning to Save Money",
    summaryTr: "Para biriktirme yolları ve harcama alışkanlıkları.",
    glossary: {
      difference: "fark",
      exactly: "tam olarak",
      huge: "kocaman",
      left: "kalmış",
      often: "sık sık",
      saved: "biriktirdim",
      suppose: "sanmak",
      until: "-e kadar",
    },
    model: {
      contactName: "Eren",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "15:34",
          text: "I've got no money left, and it's only the middle of the month!",
          textTr: "Hiç param kalmadı ve daha ayın ortasındayız!",
        },
        {
          id: "m2",
          sender: "me",
          time: "15:36",
          text: "Do you know where it all goes?",
          textTr: "Hepsinin nereye gittiğini biliyor musun?",
        },
        {
          id: "m3",
          sender: "them",
          time: "15:37",
          text: "Not exactly. I suppose I eat out too often.",
          textTr: "Tam olarak değil. Sanırım çok sık dışarıda yiyorum.",
        },
        {
          id: "m4",
          sender: "me",
          time: "15:39",
          text: "I used to do that too, until I started writing everything down.",
          textTr: "Her şeyi not almaya başlayana kadar ben de öyle yapardım.",
        },
        {
          id: "m5",
          sender: "them",
          time: "15:40",
          text: "Did it make a big difference?",
          textTr: "Büyük bir fark yarattı mı?",
        },
        {
          id: "m6",
          sender: "me",
          time: "15:42",
          text: "Huge! I saved enough for a holiday in six months.",
          textTr: "Hem de çok! Altı ayda bir tatile yetecek kadar biriktirdim.",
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
            prompt: "Are you good at saving money?",
            promptTr: "Para biriktirmede iyi misin?",
          },
          {
            id: "p2",
            prompt: "What do you spend too much on?",
            promptTr: "Neye çok fazla para harcıyorsun?",
          },
          {
            id: "p3",
            prompt: "What was the best thing you ever bought?",
            promptTr: "Aldığın en iyi şey neydi?",
          },
          {
            id: "p4",
            prompt: "What would you do with a lot of money?",
            promptTr: "Çok paran olsa ne yapardın?",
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
            prompt: "Give a friend three tips for saving money.",
            promptTr: "Bir arkadaşına para biriktirmek için üç öneri ver.",
          },
          {
            id: "b2",
            prompt: "A friend wants to borrow money. What do you say?",
            promptTr: "Bir arkadaşın borç istiyor. Ne söylersin?",
          },
          {
            id: "b3",
            prompt: "Plan a fun weekend without spending money.",
            promptTr: "Para harcamadan eğlenceli bir hafta sonu planla.",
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
            prompt: "Should children get pocket money?",
            promptTr: "Çocuklar harçlık almalı mı?",
          },
          {
            id: "c2",
            prompt: "Can money make people happy?",
            promptTr: "Para insanları mutlu edebilir mi?",
          },
          {
            id: "c3",
            prompt: "Do you pay with cash or by card?",
            promptTr: "Nakit mi, kartla mı ödersin?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "I used to eat out too often",
          speakWhenDoneTr: "Eskiden çok sık dışarıda yerdim.",
          words: [
            { answer: "i", letters: ["i"] },
            { answer: "used", letters: ["e", "u", "s", "d"] },
            { answer: "to", letters: ["o", "t"] },
            { answer: "eat", letters: ["t", "e", "a"] },
            { answer: "out", letters: ["u", "t", "o"] },
            { answer: "too", letters: ["o", "t", "o"] },
            { answer: "often", letters: ["n", "t", "e", "o", "f"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "I saved enough for a holiday",
          speakWhenDoneTr: "Bir tatile yetecek kadar biriktirdim.",
          words: [
            { answer: "i", letters: ["i"] },
            { answer: "saved", letters: ["a", "e", "d", "s", "v"] },
            { answer: "enough", letters: ["e", "n", "o", "u", "h", "g"] },
            { answer: "for", letters: ["o", "f", "r"] },
            { answer: "a", letters: ["a"] },
            { answer: "holiday", letters: ["y", "o", "i", "d", "a", "h", "l"] },
          ],
        },
      ],
    },
  },
  {
    id: "b1-speaking-did-you-see-the-news",
    level: "B1",
    title: "Haberlerde Gördün mü?",
    titleEn: "Did You See the News?",
    summaryTr: "Şaşırtıcı bir haberi aktarma ve yorumlama.",
    glossary: {
      attic: "tavan arası",
      check: "kontrol etmek",
      incredible: "inanılmaz",
      mentioned: "bahsetti",
      own: "kendi",
      sold: "satıldı",
      worth: "değerinde",
    },
    model: {
      contactName: "Victor",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "11:41",
          text: "Have you heard about the man who found a painting in his attic?",
          textTr: "Tavan arasında tablo bulan adamı duydun mu?",
        },
        {
          id: "m2",
          sender: "me",
          time: "11:42",
          text: "No, I haven't. Was it worth anything?",
          textTr: "Hayır, duymadım. Bir değeri var mıymış?",
        },
        {
          id: "m3",
          sender: "them",
          time: "11:44",
          text: "It was sold for more than a million euros!",
          textTr: "Bir milyon avrodan fazlaya satılmış!",
        },
        {
          id: "m4",
          sender: "me",
          time: "11:45",
          text: "That's incredible. How long had it been there?",
          textTr: "İnanılmaz. Ne zamandır oradaymış?",
        },
        {
          id: "m5",
          sender: "them",
          time: "11:46",
          text: "For about sixty years. His grandmother had never mentioned it.",
          textTr: "Yaklaşık altmış yıldır. Büyükannesi ondan hiç bahsetmemiş.",
        },
        {
          id: "m6",
          sender: "me",
          time: "11:47",
          text: "I'm going to check my own attic right now!",
          textTr: "Hemen gidip kendi tavan aramı kontrol edeceğim!",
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
            prompt: "What was the most surprising news you heard recently?",
            promptTr: "Son zamanlarda duyduğun en şaşırtıcı haber neydi?",
          },
          {
            id: "p2",
            prompt: "Have you ever found something valuable?",
            promptTr: "Hiç değerli bir şey buldun mu?",
          },
          {
            id: "p3",
            prompt: "What is the oldest thing in your family?",
            promptTr: "Ailendeki en eski eşya nedir?",
          },
          {
            id: "p4",
            prompt: "Do you like to follow the news?",
            promptTr: "Haberleri takip etmeyi sever misin?",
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
            prompt: "Tell a piece of good news.",
            promptTr: "Güzel bir haber ver.",
          },
          {
            id: "b2",
            prompt: "You are a reporter. Describe an event.",
            promptTr: "Sen muhabirsin. Bir olayı anlat.",
          },
          {
            id: "b3",
            prompt: "React to a friend who has won a prize.",
            promptTr: "Ödül kazanan bir arkadaşına tepki ver.",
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
            prompt: "Is there too much bad news?",
            promptTr: "Çok fazla kötü haber mi var?",
          },
          {
            id: "c2",
            prompt: "What would you do if you found a lot of money?",
            promptTr: "Çok para bulsan ne yapardın?",
          },
          {
            id: "c3",
            prompt: "Should old art belong to museums?",
            promptTr: "Eski sanat eserleri müzelere mi ait olmalı?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "The painting was sold for a million euros",
          speakWhenDoneTr: "Tablo bir milyon avroya satıldı.",
          words: [
            { answer: "the", letters: ["e", "t", "h"] },
            {
              answer: "painting",
              letters: ["p", "i", "t", "n", "i", "a", "g", "n"],
            },
            { answer: "was", letters: ["s", "w", "a"] },
            { answer: "sold", letters: ["d", "l", "o", "s"] },
            { answer: "for", letters: ["o", "f", "r"] },
            { answer: "a", letters: ["a"] },
            { answer: "million", letters: ["o", "n", "i", "i", "m", "l", "l"] },
            { answer: "euros", letters: ["r", "s", "u", "o", "e"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Have you heard the news",
          speakWhenDoneTr: "Haberi duydun mu?",
          words: [
            { answer: "have", letters: ["v", "e", "h", "a"] },
            { answer: "you", letters: ["u", "y", "o"] },
            { answer: "heard", letters: ["h", "d", "e", "r", "a"] },
            { answer: "the", letters: ["e", "h", "t"] },
            { answer: "news", letters: ["w", "s", "e", "n"] },
          ],
        },
      ],
    },
  },
  {
    id: "b1-speaking-planning-a-hike",
    level: "B1",
    title: "Doğada Yürüyüş",
    titleEn: "Planning a Hike",
    summaryTr: "Yürüyüş rotası ve hazırlık hakkında karar verme.",
    glossary: {
      along: "boyunca",
      case: "(in case) -ir diye",
      cliffs: "uçurumlar",
      forecast: "hava tahmini",
      might: "-ebilir",
      path: "patika, yol",
      plenty: "bolca",
      waterproof: "su geçirmez",
    },
    model: {
      contactName: "Arda",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "17:10",
          text: "Shall we take the forest path or the one along the cliffs?",
          textTr: "Orman yolundan mı, uçurum kenarındaki yoldan mı gidelim?",
        },
        {
          id: "m2",
          sender: "me",
          time: "17:11",
          text: "The cliff path has better views, but it might be windy.",
          textTr: "Uçurum yolunun manzarası daha güzel ama rüzgârlı olabilir.",
        },
        {
          id: "m3",
          sender: "them",
          time: "17:13",
          text: "True. The forecast says it could rain in the afternoon.",
          textTr:
            "Doğru. Hava tahminine göre öğleden sonra yağmur yağabilirmiş.",
        },
        {
          id: "m4",
          sender: "me",
          time: "17:15",
          text: "Then we'd better leave early and take waterproof jackets.",
          textTr: "O zaman erken çıkıp su geçirmez mont alsak iyi olur.",
        },
        {
          id: "m5",
          sender: "them",
          time: "17:17",
          text: "I'll bring a map in case our phones don't work.",
          textTr: "Telefonlarımız çekmezse diye harita getiririm.",
        },
        {
          id: "m6",
          sender: "me",
          time: "17:19",
          text: "Perfect. I'll pack some snacks and plenty of water.",
          textTr: "Mükemmel. Ben de atıştırmalık ve bolca su koyarım.",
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
            prompt: "Do you enjoy walking in nature?",
            promptTr: "Doğada yürümeyi sever misin?",
          },
          {
            id: "p2",
            prompt: "What is the most beautiful place you have walked in?",
            promptTr: "Yürüdüğün en güzel yer neresi?",
          },
          {
            id: "p3",
            prompt: "What would you take on a long hike?",
            promptTr: "Uzun bir yürüyüşe ne götürürdün?",
          },
          {
            id: "p4",
            prompt: "Have you ever got lost outdoors?",
            promptTr: "Açık havada hiç kayboldun mu?",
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
            prompt: "Plan a day trip with a friend.",
            promptTr: "Bir arkadaşınla günübirlik gezi planla.",
          },
          {
            id: "b2",
            prompt: "Give safety advice to hikers.",
            promptTr: "Yürüyüşçülere güvenlik tavsiyesi ver.",
          },
          {
            id: "b3",
            prompt: "Describe a path near your home.",
            promptTr: "Evinin yakınındaki bir yolu tarif et.",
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
            prompt: "Mountains, forest or sea?",
            promptTr: "Dağ mı, orman mı, deniz mi?",
          },
          {
            id: "c2",
            prompt: "Can you read a paper map?",
            promptTr: "Kâğıt harita okuyabilir misin?",
          },
          {
            id: "c3",
            prompt: "Do people spend enough time in nature?",
            promptTr: "İnsanlar doğada yeterince zaman geçiriyor mu?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "We had better leave early",
          speakWhenDoneTr: "Erken çıksak iyi olur.",
          words: [
            { answer: "we", letters: ["e", "w"] },
            { answer: "had", letters: ["d", "a", "h"] },
            { answer: "better", letters: ["e", "r", "b", "e", "t", "t"] },
            { answer: "leave", letters: ["e", "l", "a", "e", "v"] },
            { answer: "early", letters: ["l", "r", "e", "y", "a"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "The cliff path has better views",
          speakWhenDoneTr: "Uçurum yolunun manzarası daha güzel.",
          words: [
            { answer: "the", letters: ["e", "h", "t"] },
            { answer: "cliff", letters: ["c", "f", "f", "i", "l"] },
            { answer: "path", letters: ["t", "p", "h", "a"] },
            { answer: "has", letters: ["s", "a", "h"] },
            { answer: "better", letters: ["r", "t", "b", "e", "e", "t"] },
            { answer: "views", letters: ["w", "i", "e", "s", "v"] },
          ],
        },
      ],
    },
  },
  {
    id: "b1-speaking-at-the-book-club",
    level: "B1",
    title: "Kitap Kulübü",
    titleEn: "At the Book Club",
    summaryTr: "Bir romanı tartışma, karakterler hakkında görüş bildirme.",
    glossary: {
      agree: "katılmak",
      character: "karakter",
      disappointed: "hayal kırıklığına uğramış",
      ending: "son",
      expected: "bekledim",
      explain: "açıklamak",
      fisherman: "balıkçı",
      realistic: "gerçekçi",
      truth: "gerçek",
    },
    model: {
      contactName: "George",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "14:51",
          text: "So, what did everyone think of the ending?",
          textTr: "Peki, herkes sonu hakkında ne düşündü?",
        },
        {
          id: "m2",
          sender: "me",
          time: "14:53",
          text: "I was disappointed. I expected the sister to come back.",
          textTr:
            "Hayal kırıklığına uğradım. Kız kardeşin geri dönmesini bekliyordum.",
        },
        {
          id: "m3",
          sender: "them",
          time: "14:54",
          text: "Really? I thought it was realistic.",
          textTr: "Öyle mi? Bence gerçekçiydi.",
        },
        {
          id: "m4",
          sender: "me",
          time: "14:56",
          text: "Maybe, but the writer didn't explain why she left.",
          textTr: "Belki ama yazar neden gittiğini açıklamadı.",
        },
        {
          id: "m5",
          sender: "them",
          time: "14:58",
          text: "I agree with you on that. Which character did you like best?",
          textTr: "Bu konuda sana katılıyorum. En çok hangi karakteri sevdin?",
        },
        {
          id: "m6",
          sender: "me",
          time: "15:00",
          text: "The old fisherman, because he always told the truth.",
          textTr: "Yaşlı balıkçıyı, çünkü hep doğruyu söylüyordu.",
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
            prompt: "What is the best book you have read this year?",
            promptTr: "Bu yıl okuduğun en iyi kitap hangisi?",
          },
          {
            id: "p2",
            prompt: "Which character would you like to meet?",
            promptTr: "Hangi karakterle tanışmak isterdin?",
          },
          {
            id: "p3",
            prompt: "Do you finish books you don't enjoy?",
            promptTr: "Sevmediğin kitapları bitirir misin?",
          },
          {
            id: "p4",
            prompt: "What kind of stories do you like?",
            promptTr: "Ne tür hikâyeleri seversin?",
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
            prompt: "Recommend a book to a friend.",
            promptTr: "Bir arkadaşına kitap öner.",
          },
          {
            id: "b2",
            prompt: "Disagree politely about a film or book.",
            promptTr:
              "Bir film veya kitap konusunda kibarca karşı görüş bildir.",
          },
          {
            id: "b3",
            prompt: "Change the ending of a story you know.",
            promptTr: "Bildiğin bir hikâyenin sonunu değiştir.",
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
            prompt: "Do you prefer happy endings?",
            promptTr: "Mutlu sonları mı tercih edersin?",
          },
          {
            id: "c2",
            prompt: "Paper books or electronic books?",
            promptTr: "Basılı kitap mı, elektronik kitap mı?",
          },
          {
            id: "c3",
            prompt: "Would you like to write a novel?",
            promptTr: "Roman yazmak ister misin?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "I agree with you on that",
          speakWhenDoneTr: "Bu konuda sana katılıyorum.",
          words: [
            { answer: "i", letters: ["i"] },
            { answer: "agree", letters: ["r", "g", "e", "e", "a"] },
            { answer: "with", letters: ["h", "t", "w", "i"] },
            { answer: "you", letters: ["u", "y", "o"] },
            { answer: "on", letters: ["n", "o"] },
            { answer: "that", letters: ["h", "t", "t", "a"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "The writer did not explain why she left",
          speakWhenDoneTr: "Yazar neden gittiğini açıklamadı.",
          words: [
            { answer: "the", letters: ["t", "e", "h"] },
            { answer: "writer", letters: ["e", "w", "r", "r", "i", "t"] },
            { answer: "did", letters: ["i", "d", "d"] },
            { answer: "not", letters: ["t", "o", "n"] },
            { answer: "explain", letters: ["l", "a", "n", "i", "e", "x", "p"] },
            { answer: "why", letters: ["w", "y", "h"] },
            { answer: "she", letters: ["e", "s", "h"] },
            { answer: "left", letters: ["e", "t", "f", "l"] },
          ],
        },
      ],
    },
  },
  {
    id: "b1-speaking-i-cant-sleep",
    level: "B1",
    title: "Uykusuzluk",
    titleEn: "I Can't Sleep",
    summaryTr: "Uyku sorununu anlatma ve öneri isteme.",
    glossary: {
      afraid: "(I'm afraid) maalesef",
      both: "ikisi de",
      since: "-den beri",
      trouble: "zorluk, sorun",
      worries: "endişeler",
      worry: "endişelenmek",
    },
    model: {
      contactName: "Dr Lewis",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "13:26",
          text: "How long have you had trouble sleeping?",
          textTr: "Ne zamandır uyumakta zorlanıyorsunuz?",
        },
        {
          id: "m2",
          sender: "me",
          time: "13:28",
          text: "Since I started my new job, about two months ago.",
          textTr: "Yeni işime başladığımdan beri, yaklaşık iki aydır.",
        },
        {
          id: "m3",
          sender: "them",
          time: "13:29",
          text: "Do you drink coffee or use your phone before bed?",
          textTr: "Yatmadan önce kahve içiyor veya telefon kullanıyor musunuz?",
        },
        {
          id: "m4",
          sender: "me",
          time: "13:31",
          text: "I'm afraid I do both. I also worry about work.",
          textTr: "Maalesef ikisini de yapıyorum. Bir de işi dert ediyorum.",
        },
        {
          id: "m5",
          sender: "them",
          time: "13:33",
          text: "Try writing your worries down, and keep the phone out of the bedroom.",
          textTr:
            "Endişelerinizi yazmayı deneyin ve telefonu yatak odasından uzak tutun.",
        },
        {
          id: "m6",
          sender: "me",
          time: "13:35",
          text: "I'll give it a try. Should I come back if nothing changes?",
          textTr: "Deneyeceğim. Bir şey değişmezse tekrar geleyim mi?",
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
            prompt: "How many hours do you need to sleep?",
            promptTr: "Kaç saat uykuya ihtiyacın var?",
          },
          {
            id: "p2",
            prompt: "What do you do when you can't sleep?",
            promptTr: "Uyuyamadığında ne yaparsın?",
          },
          {
            id: "p3",
            prompt: "Do you remember your dreams?",
            promptTr: "Rüyalarını hatırlar mısın?",
          },
          {
            id: "p4",
            prompt: "What do you usually worry about?",
            promptTr: "Genelde neyi dert edersin?",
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
            prompt: "Advise a friend who is always tired.",
            promptTr: "Sürekli yorgun olan bir arkadaşına tavsiye ver.",
          },
          {
            id: "b2",
            prompt: "Describe a strange dream.",
            promptTr: "Garip bir rüyayı anlat.",
          },
          {
            id: "b3",
            prompt: "Explain your evening routine.",
            promptTr: "Akşam rutinini anlat.",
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
            prompt: "Are you a morning person or a night person?",
            promptTr: "Sabah insanı mısın, gece insanı mı?",
          },
          {
            id: "c2",
            prompt: "Is a short sleep in the afternoon good for you?",
            promptTr: "Öğleden sonra kısa bir uyku iyi gelir mi?",
          },
          {
            id: "c3",
            prompt: "Do you sleep better at home or on holiday?",
            promptTr: "Evde mi, tatilde mi daha iyi uyursun?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "I have had trouble sleeping lately",
          speakWhenDoneTr: "Son zamanlarda uyumakta zorlanıyorum.",
          words: [
            { answer: "i", letters: ["i"] },
            { answer: "have", letters: ["v", "h", "a", "e"] },
            { answer: "had", letters: ["h", "d", "a"] },
            { answer: "trouble", letters: ["r", "o", "t", "b", "l", "u", "e"] },
            {
              answer: "sleeping",
              letters: ["s", "n", "p", "g", "i", "e", "l", "e"],
            },
            { answer: "lately", letters: ["y", "t", "e", "l", "a", "l"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Keep your phone out of the bedroom",
          speakWhenDoneTr: "Telefonunu yatak odasından uzak tut.",
          words: [
            { answer: "keep", letters: ["e", "k", "e", "p"] },
            { answer: "your", letters: ["u", "r", "o", "y"] },
            { answer: "phone", letters: ["n", "e", "o", "p", "h"] },
            { answer: "out", letters: ["o", "t", "u"] },
            { answer: "of", letters: ["f", "o"] },
            { answer: "the", letters: ["h", "t", "e"] },
            { answer: "bedroom", letters: ["d", "r", "m", "o", "o", "e", "b"] },
          ],
        },
      ],
    },
  },
  {
    id: "b1-speaking-becoming-a-volunteer",
    level: "B1",
    title: "Gönüllü Olmak",
    titleEn: "Becoming a Volunteer",
    summaryTr: "Barınakta gönüllü çalışma hakkında bilgi alma.",
    glossary: {
      expected: "beklenen",
      experience: "deneyim",
      poster: "afiş",
      rely: "(rely on) güvenmek",
      shelter: "barınak",
      train: "eğitmek",
      volunteers: "gönüllüler",
    },
    model: {
      contactName: "Andrew",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "me",
          time: "08:31",
          text: "I saw your poster. Are you still looking for volunteers?",
          textTr: "Afişinizi gördüm. Hâlâ gönüllü arıyor musunuz?",
        },
        {
          id: "m2",
          sender: "them",
          time: "08:32",
          text: "Yes, we are! Have you got any experience with animals?",
          textTr: "Evet, arıyoruz! Hayvanlarla deneyiminiz var mı?",
        },
        {
          id: "m3",
          sender: "me",
          time: "08:33",
          text: "I've had a cat for years, but I've never worked in a shelter.",
          textTr: "Yıllardır kedim var ama hiç barınakta çalışmadım.",
        },
        {
          id: "m4",
          sender: "them",
          time: "08:34",
          text: "That's fine. We train everybody before they start.",
          textTr: "Sorun değil. Başlamadan önce herkesi eğitiyoruz.",
        },
        {
          id: "m5",
          sender: "me",
          time: "08:35",
          text: "How many hours would I be expected to work?",
          textTr: "Kaç saat çalışmam beklenir?",
        },
        {
          id: "m6",
          sender: "them",
          time: "08:36",
          text: "Just one morning a week, but we need people we can rely on.",
          textTr:
            "Haftada sadece bir sabah ama güvenebileceğimiz insanlara ihtiyacımız var.",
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
            prompt: "Have you ever done voluntary work?",
            promptTr: "Hiç gönüllü çalıştın mı?",
          },
          {
            id: "p2",
            prompt: "Which cause is important to you?",
            promptTr: "Hangi amaç senin için önemli?",
          },
          {
            id: "p3",
            prompt: "How could you help people in your area?",
            promptTr: "Bölgendeki insanlara nasıl yardım edebilirsin?",
          },
          {
            id: "p4",
            prompt: "What skills could you teach others?",
            promptTr: "Başkalarına hangi becerileri öğretebilirsin?",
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
            prompt: "Persuade people to become volunteers.",
            promptTr: "İnsanları gönüllü olmaya ikna et.",
          },
          {
            id: "b2",
            prompt: "Ask for information about a volunteer job.",
            promptTr: "Bir gönüllü iş hakkında bilgi iste.",
          },
          {
            id: "b3",
            prompt: "Talk about a time you helped a stranger.",
            promptTr: "Bir yabancıya yardım ettiğin bir anı anlat.",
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
            prompt: "Should students do voluntary work?",
            promptTr: "Öğrenciler gönüllü çalışmalı mı?",
          },
          {
            id: "c2",
            prompt: "Does helping others make us happier?",
            promptTr: "Başkalarına yardım etmek bizi daha mutlu eder mi?",
          },
          {
            id: "c3",
            prompt: "Would you rather give time or money?",
            promptTr: "Zaman mı, para mı bağışlamayı yeğlersin?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "I have never worked in a shelter",
          speakWhenDoneTr: "Hiç barınakta çalışmadım.",
          words: [
            { answer: "i", letters: ["i"] },
            { answer: "have", letters: ["a", "h", "v", "e"] },
            { answer: "never", letters: ["e", "v", "e", "n", "r"] },
            { answer: "worked", letters: ["r", "w", "d", "k", "e", "o"] },
            { answer: "in", letters: ["n", "i"] },
            { answer: "a", letters: ["a"] },
            { answer: "shelter", letters: ["e", "t", "l", "r", "s", "h", "e"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "We need people we can rely on",
          speakWhenDoneTr: "Güvenebileceğimiz insanlara ihtiyacımız var.",
          words: [
            { answer: "we", letters: ["e", "w"] },
            { answer: "need", letters: ["e", "e", "n", "d"] },
            { answer: "people", letters: ["p", "e", "e", "p", "l", "o"] },
            { answer: "we", letters: ["e", "w"] },
            { answer: "can", letters: ["n", "a", "c"] },
            { answer: "rely", letters: ["r", "e", "y", "l"] },
            { answer: "on", letters: ["n", "o"] },
          ],
        },
      ],
    },
  },
  {
    id: "b1-speaking-helping-grandpa-with-technology",
    level: "B1",
    title: "Teknolojiyle Yardım",
    titleEn: "Helping Grandpa with Technology",
    summaryTr: "Birine teknolojik bir işlemi adım adım anlatma.",
    glossary: {
      arrow: "ok işareti",
      choose: "seçmek",
      disappeared: "kayboldu",
      mistake: "(by mistake) yanlışlıkla",
      panic: "panik yapmak",
      press: "basmak",
      yourself: "kendin",
    },
    model: {
      contactName: "Grandpa",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "09:33",
          text: "This phone hates me. How do I send your cousin a photo?",
          textTr:
            "Bu telefon benden nefret ediyor. Kuzenine nasıl fotoğraf göndereceğim?",
        },
        {
          id: "m2",
          sender: "me",
          time: "09:35",
          text: "Open the photo first, and then press the little arrow.",
          textTr: "Önce fotoğrafı aç, sonra küçük oka bas.",
        },
        {
          id: "m3",
          sender: "them",
          time: "09:36",
          text: "I've pressed it, but now everything has disappeared!",
          textTr: "Bastım ama şimdi her şey kayboldu!",
        },
        {
          id: "m4",
          sender: "me",
          time: "09:38",
          text: "Don't panic. You've just closed the app by mistake.",
          textTr: "Panik yapma. Sadece yanlışlıkla uygulamayı kapattın.",
        },
        {
          id: "m5",
          sender: "them",
          time: "09:39",
          text: "All right, I see the arrow. What comes next?",
          textTr: "Tamam, oku görüyorum. Sırada ne var?",
        },
        {
          id: "m6",
          sender: "me",
          time: "09:40",
          text: "Choose her name and press send. See? You did it yourself!",
          textTr: "Onun adını seç ve gönder'e bas. Gördün mü? Kendin yaptın!",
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
            prompt: "Do you help older people with technology?",
            promptTr: "Yaşlılara teknoloji konusunda yardım eder misin?",
          },
          {
            id: "p2",
            prompt: "Which gadget do you use most?",
            promptTr: "En çok hangi cihazı kullanırsın?",
          },
          {
            id: "p3",
            prompt: "What technology do you find confusing?",
            promptTr: "Hangi teknoloji sana karmaşık geliyor?",
          },
          {
            id: "p4",
            prompt: "How has technology changed your family life?",
            promptTr: "Teknoloji aile hayatını nasıl değiştirdi?",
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
            prompt: "Explain how to make a video call.",
            promptTr: "Görüntülü aramanın nasıl yapıldığını açıkla.",
          },
          {
            id: "b2",
            prompt: "Explain how to use a machine in your home.",
            promptTr: "Evindeki bir makinenin kullanımını anlat.",
          },
          {
            id: "b3",
            prompt: "Your computer has crashed. Ask for help.",
            promptTr: "Bilgisayarın çöktü. Yardım iste.",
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
            prompt: "Are you patient when you teach someone?",
            promptTr: "Birine bir şey öğretirken sabırlı mısın?",
          },
          {
            id: "c2",
            prompt: "Which invention changed the world most?",
            promptTr: "Hangi icat dünyayı en çok değiştirdi?",
          },
          {
            id: "c3",
            prompt: "Could you live a week without the internet?",
            promptTr: "Bir hafta internetsiz yaşayabilir misin?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "You closed the app by mistake",
          speakWhenDoneTr: "Uygulamayı yanlışlıkla kapattın.",
          words: [
            { answer: "you", letters: ["o", "u", "y"] },
            { answer: "closed", letters: ["s", "c", "d", "l", "e", "o"] },
            { answer: "the", letters: ["e", "t", "h"] },
            { answer: "app", letters: ["p", "p", "a"] },
            { answer: "by", letters: ["y", "b"] },
            { answer: "mistake", letters: ["m", "t", "k", "a", "e", "i", "s"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Press the little arrow",
          speakWhenDoneTr: "Küçük oka bas.",
          words: [
            { answer: "press", letters: ["p", "r", "s", "s", "e"] },
            { answer: "the", letters: ["h", "e", "t"] },
            { answer: "little", letters: ["l", "e", "t", "t", "l", "i"] },
            { answer: "arrow", letters: ["w", "a", "o", "r", "r"] },
          ],
        },
      ],
    },
  },
  {
    id: "b1-speaking-a-wedding-invitation",
    level: "B1",
    title: "Düğün Daveti",
    titleEn: "A Wedding Invitation",
    summaryTr: "Düğün hazırlığı ve bir daveti geri çevirme.",
    glossary: {
      afraid: "(I'm afraid) maalesef",
      conference: "konferans",
      forward: "(look forward to) dört gözle beklemek",
      invitation: "davetiye",
      pity: "yazık",
      wedding: "düğün",
    },
    model: {
      contactName: "Barış",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "16:45",
          text: "Did you get our wedding invitation?",
          textTr: "Düğün davetiyemizi aldın mı?",
        },
        {
          id: "m2",
          sender: "me",
          time: "16:47",
          text: "Yes, it's beautiful! But I'm afraid I've got bad news.",
          textTr: "Evet, çok güzel! Ama maalesef kötü bir haberim var.",
        },
        {
          id: "m3",
          sender: "them",
          time: "16:48",
          text: "Don't tell me you can't come!",
          textTr: "Gelemeyeceğini söyleme sakın!",
        },
        {
          id: "m4",
          sender: "me",
          time: "16:50",
          text: "I'll be in Berlin for a conference that week. I'm so sorry.",
          textTr: "O hafta bir konferans için Berlin'de olacağım. Çok üzgünüm.",
        },
        {
          id: "m5",
          sender: "them",
          time: "16:51",
          text: "What a pity! We were looking forward to seeing you.",
          textTr: "Ne yazık! Seni görmeyi dört gözle bekliyorduk.",
        },
        {
          id: "m6",
          sender: "me",
          time: "16:52",
          text: "Let me take you both to dinner when I'm back.",
          textTr: "Dönünce ikinizi de yemeğe götüreyim.",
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
            prompt: "Describe a wedding you have been to.",
            promptTr: "Gittiğin bir düğünü anlat.",
          },
          {
            id: "p2",
            prompt: "What are weddings like in your country?",
            promptTr: "Ülkende düğünler nasıldır?",
          },
          {
            id: "p3",
            prompt: "What is a good wedding present?",
            promptTr: "İyi bir düğün hediyesi nedir?",
          },
          {
            id: "p4",
            prompt: "What are you looking forward to?",
            promptTr: "Neyi dört gözle bekliyorsun?",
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
            prompt: "Turn down an invitation politely.",
            promptTr: "Bir daveti kibarca geri çevir.",
          },
          {
            id: "b2",
            prompt: "Give a short speech at a friend's wedding.",
            promptTr: "Bir arkadaşının düğününde kısa bir konuşma yap.",
          },
          {
            id: "b3",
            prompt: "Plan a dinner for two friends.",
            promptTr: "İki arkadaşın için akşam yemeği planla.",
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
            prompt: "Big wedding or small wedding?",
            promptTr: "Büyük düğün mü, küçük düğün mü?",
          },
          {
            id: "c2",
            prompt: "Do people spend too much on weddings?",
            promptTr: "İnsanlar düğünlere çok mu para harcıyor?",
          },
          {
            id: "c3",
            prompt: "Is work ever more important than a friend?",
            promptTr: "İş bir arkadaştan daha önemli olabilir mi?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "I am looking forward to seeing you",
          speakWhenDoneTr: "Seni görmeyi dört gözle bekliyorum.",
          words: [
            { answer: "i", letters: ["i"] },
            { answer: "am", letters: ["m", "a"] },
            { answer: "looking", letters: ["n", "i", "o", "o", "k", "l", "g"] },
            { answer: "forward", letters: ["r", "w", "o", "f", "r", "d", "a"] },
            { answer: "to", letters: ["o", "t"] },
            { answer: "seeing", letters: ["e", "n", "g", "i", "e", "s"] },
            { answer: "you", letters: ["u", "o", "y"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "I am afraid I can not come",
          speakWhenDoneTr: "Maalesef gelemiyorum.",
          words: [
            { answer: "i", letters: ["i"] },
            { answer: "am", letters: ["m", "a"] },
            { answer: "afraid", letters: ["r", "i", "f", "a", "a", "d"] },
            { answer: "i", letters: ["i"] },
            { answer: "can", letters: ["n", "a", "c"] },
            { answer: "not", letters: ["o", "n", "t"] },
            { answer: "come", letters: ["e", "m", "o", "c"] },
          ],
        },
      ],
    },
  },
  {
    id: "b1-speaking-renting-a-car",
    level: "B1",
    title: "Araba Kiralama",
    titleEn: "Renting a Car",
    summaryTr: "Araç kiralama koşullarını sorma ve pazarlık.",
    glossary: {
      booked: "ayırttı",
      breaks: "(break down) bozulmak",
      expected: "bekledim",
      extra: "ek",
      include: "içermek",
      insurance: "sigorta",
      luggage: "bavullar",
      return: "iade etmek",
    },
    model: {
      contactName: "Rental Agent",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "12:55",
          text: "You've booked a small car for four days. Is that correct?",
          textTr: "Dört günlüğüne küçük bir araba ayırtmışsınız. Doğru mu?",
        },
        {
          id: "m2",
          sender: "me",
          time: "12:56",
          text: "Yes, but we have more luggage than I expected.",
          textTr: "Evet ama beklediğimden daha fazla bavulumuz var.",
        },
        {
          id: "m3",
          sender: "them",
          time: "12:58",
          text: "We could offer you a larger one for ten euros extra a day.",
          textTr: "Günlük on avro farkla daha büyüğünü verebiliriz.",
        },
        {
          id: "m4",
          sender: "me",
          time: "12:59",
          text: "Does that include insurance?",
          textTr: "Buna sigorta dâhil mi?",
        },
        {
          id: "m5",
          sender: "them",
          time: "13:00",
          text: "Basic insurance, yes. You must return it with a full tank.",
          textTr: "Temel sigorta, evet. Dolu depoyla iade etmeniz gerekiyor.",
        },
        {
          id: "m6",
          sender: "me",
          time: "13:02",
          text: "Fine. What should we do if the car breaks down?",
          textTr: "Tamam. Araba bozulursa ne yapmalıyız?",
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
            prompt: "Do you like driving, or would you like to learn?",
            promptTr:
              "Araba kullanmayı sever misin, yoksa öğrenmek mi istersin?",
          },
          {
            id: "p2",
            prompt: "Where would you go on a road trip?",
            promptTr: "Araba yolculuğuna nereye çıkardın?",
          },
          {
            id: "p3",
            prompt: "What was your longest car journey?",
            promptTr: "En uzun araba yolculuğun hangisiydi?",
          },
          {
            id: "p4",
            prompt: "Are drivers polite in your city?",
            promptTr: "Şehrindeki sürücüler nazik midir?",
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
            prompt: "Rent a car for a family holiday.",
            promptTr: "Aile tatili için araba kirala.",
          },
          {
            id: "b2",
            prompt: "Your car has broken down. Call for help.",
            promptTr: "Araban bozuldu. Yardım çağır.",
          },
          {
            id: "b3",
            prompt: "Explain the road rules in your country.",
            promptTr: "Ülkendeki trafik kurallarını açıkla.",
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
            prompt: "Should cars be banned from city centres?",
            promptTr: "Arabalar şehir merkezlerinde yasaklanmalı mı?",
          },
          {
            id: "c2",
            prompt: "Would you trust a car without a driver?",
            promptTr: "Sürücüsüz bir arabaya güvenir miydin?",
          },
          {
            id: "c3",
            prompt: "What music is best for a long drive?",
            promptTr: "Uzun bir yolculuk için en iyi müzik hangisi?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Does the price include insurance",
          speakWhenDoneTr: "Fiyata sigorta dâhil mi?",
          words: [
            { answer: "does", letters: ["o", "e", "d", "s"] },
            { answer: "the", letters: ["h", "t", "e"] },
            { answer: "price", letters: ["p", "r", "c", "i", "e"] },
            { answer: "include", letters: ["c", "u", "l", "d", "e", "n", "i"] },
            {
              answer: "insurance",
              letters: ["s", "u", "i", "n", "n", "a", "c", "e", "r"],
            },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "What should we do if the car breaks down",
          speakWhenDoneTr: "Araba bozulursa ne yapmalıyız?",
          words: [
            { answer: "what", letters: ["t", "w", "h", "a"] },
            { answer: "should", letters: ["d", "o", "h", "s", "u", "l"] },
            { answer: "we", letters: ["e", "w"] },
            { answer: "do", letters: ["o", "d"] },
            { answer: "if", letters: ["f", "i"] },
            { answer: "the", letters: ["h", "t", "e"] },
            { answer: "car", letters: ["r", "c", "a"] },
            { answer: "breaks", letters: ["s", "a", "b", "k", "e", "r"] },
            { answer: "down", letters: ["w", "d", "o", "n"] },
          ],
        },
      ],
    },
  },
  {
    id: "b1-speaking-trying-to-eat-better",
    level: "B1",
    title: "Sağlıklı Beslenme",
    titleEn: "Trying to Eat Better",
    summaryTr: "Beslenme alışkanlıklarını değiştirme üzerine konuşma.",
    glossary: {
      awful: "berbat",
      cut: "(cut down on) azaltmak",
      decided: "karar verdim",
      dessert: "tatlı",
      noticed: "fark etti",
      sweeter: "daha tatlı",
      tastes: "tadı … geliyor",
    },
    model: {
      contactName: "Cem",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "17:02",
          text: "You're not having any dessert? That's not like you!",
          textTr: "Tatlı yemiyor musun? Bu hiç sana göre değil!",
        },
        {
          id: "m2",
          sender: "me",
          time: "17:04",
          text: "I've decided to cut down on sugar for a month.",
          textTr: "Bir ay boyunca şekeri azaltmaya karar verdim.",
        },
        {
          id: "m3",
          sender: "them",
          time: "17:06",
          text: "Good for you. Is it as hard as people say?",
          textTr: "Aferin sana. Söyledikleri kadar zor mu?",
        },
        {
          id: "m4",
          sender: "me",
          time: "17:08",
          text: "The first few days were awful. I had headaches all the time.",
          textTr: "İlk birkaç gün berbattı. Sürekli başım ağrıyordu.",
        },
        {
          id: "m5",
          sender: "them",
          time: "17:10",
          text: "And now? Have you noticed any changes?",
          textTr: "Ya şimdi? Bir değişiklik fark ettin mi?",
        },
        {
          id: "m6",
          sender: "me",
          time: "17:11",
          text: "Yes, I have more energy, and fruit tastes much sweeter!",
          textTr:
            "Evet, daha enerjiğim ve meyvelerin tadı çok daha tatlı geliyor!",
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
            prompt: "How healthy is your diet?",
            promptTr: "Beslenmen ne kadar sağlıklı?",
          },
          {
            id: "p2",
            prompt: "What food could you never give up?",
            promptTr: "Hangi yiyecekten asla vazgeçemezsin?",
          },
          {
            id: "p3",
            prompt: "Have you ever changed your eating habits?",
            promptTr: "Beslenme alışkanlığını hiç değiştirdin mi?",
          },
          {
            id: "p4",
            prompt: "What do you eat when you are stressed?",
            promptTr: "Stresliyken ne yersin?",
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
            prompt: "Give advice to someone who wants to eat better.",
            promptTr: "Daha iyi beslenmek isteyen birine tavsiye ver.",
          },
          {
            id: "b2",
            prompt: "Refuse food politely at a friend's house.",
            promptTr: "Arkadaşının evinde yemeği kibarca reddet.",
          },
          {
            id: "b3",
            prompt: "Describe a healthy day of meals.",
            promptTr: "Sağlıklı bir günün öğünlerini anlat.",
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
            prompt: "Should schools sell sweets?",
            promptTr: "Okullar şekerleme satmalı mı?",
          },
          {
            id: "c2",
            prompt: "Is healthy food too expensive?",
            promptTr: "Sağlıklı yiyecekler çok mu pahalı?",
          },
          {
            id: "c3",
            prompt: "Do you read food labels?",
            promptTr: "Gıda etiketlerini okur musun?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "I decided to cut down on sugar",
          speakWhenDoneTr: "Şekeri azaltmaya karar verdim.",
          words: [
            { answer: "i", letters: ["i"] },
            { answer: "decided", letters: ["d", "d", "c", "d", "e", "e", "i"] },
            { answer: "to", letters: ["o", "t"] },
            { answer: "cut", letters: ["u", "c", "t"] },
            { answer: "down", letters: ["n", "w", "d", "o"] },
            { answer: "on", letters: ["n", "o"] },
            { answer: "sugar", letters: ["g", "a", "u", "s", "r"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Have you noticed any changes",
          speakWhenDoneTr: "Herhangi bir değişiklik fark ettin mi?",
          words: [
            { answer: "have", letters: ["a", "v", "e", "h"] },
            { answer: "you", letters: ["u", "y", "o"] },
            { answer: "noticed", letters: ["i", "t", "e", "n", "o", "d", "c"] },
            { answer: "any", letters: ["a", "y", "n"] },
            { answer: "changes", letters: ["e", "n", "g", "h", "s", "c", "a"] },
          ],
        },
      ],
    },
  },
  {
    id: "b1-speaking-joining-the-drama-club",
    level: "B1",
    title: "Tiyatro Provası",
    titleEn: "Joining the Drama Club",
    summaryTr: "Sahne korkusu ve yeni bir deneyime başlama.",
    glossary: {
      acted: "oynadı",
      aloud: "sesli",
      audience: "seyirci",
      confident: "özgüvenli",
      join: "katılmak",
      primary: "(primary school) ilkokul",
      quite: "oldukça",
      shy: "utangaç",
    },
    model: {
      contactName: "Director Hugh",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "13:05",
          text: "Have you ever acted in front of an audience?",
          textTr: "Hiç seyirci önünde oynadın mı?",
        },
        {
          id: "m2",
          sender: "me",
          time: "13:06",
          text: "Only once, at primary school. I was a tree!",
          textTr: "Sadece bir kere, ilkokulda. Bir ağaçtım!",
        },
        {
          id: "m3",
          sender: "them",
          time: "13:08",
          text: "Everybody has to start somewhere. Why do you want to join us?",
          textTr: "Herkes bir yerden başlar. Neden bize katılmak istiyorsun?",
        },
        {
          id: "m4",
          sender: "me",
          time: "13:09",
          text: "I'm quite shy, and I'd like to become more confident.",
          textTr: "Oldukça utangacım ve daha özgüvenli olmak istiyorum.",
        },
        {
          id: "m5",
          sender: "them",
          time: "13:11",
          text: "Theatre is perfect for that. Could you read this part aloud?",
          textTr: "Tiyatro bunun için birebir. Bu bölümü sesli okur musun?",
        },
        {
          id: "m6",
          sender: "me",
          time: "13:13",
          text: "Now? In front of everyone? All right, here goes!",
          textTr: "Şimdi mi? Herkesin önünde mi? Peki, başlıyorum!",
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
            prompt: "Are you shy or confident?",
            promptTr: "Utangaç mısın, özgüvenli mi?",
          },
          {
            id: "p2",
            prompt: "Have you ever performed on a stage?",
            promptTr: "Hiç sahneye çıktın mı?",
          },
          {
            id: "p3",
            prompt: "How do you feel when you speak in public?",
            promptTr: "Topluluk önünde konuşurken nasıl hissedersin?",
          },
          {
            id: "p4",
            prompt: "Which club would you like to join?",
            promptTr: "Hangi kulübe katılmak istersin?",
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
            prompt: "Encourage a shy friend to try something new.",
            promptTr: "Utangaç bir arkadaşını yeni bir şey denemeye teşvik et.",
          },
          {
            id: "b2",
            prompt: "Introduce yourself to a group.",
            promptTr: "Bir gruba kendini tanıt.",
          },
          {
            id: "b3",
            prompt: "Tell a story using different voices.",
            promptTr: "Farklı sesler kullanarak bir hikâye anlat.",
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
            prompt: "Do you prefer the theatre or the cinema?",
            promptTr: "Tiyatroyu mu, sinemayı mı tercih edersin?",
          },
          {
            id: "c2",
            prompt: "What role would you like to play?",
            promptTr: "Hangi rolü oynamak isterdin?",
          },
          {
            id: "c3",
            prompt: "Can people learn to be confident?",
            promptTr: "İnsanlar özgüvenli olmayı öğrenebilir mi?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "I would like to become more confident",
          speakWhenDoneTr: "Daha özgüvenli olmak istiyorum.",
          words: [
            { answer: "i", letters: ["i"] },
            { answer: "would", letters: ["d", "u", "o", "l", "w"] },
            { answer: "like", letters: ["i", "e", "l", "k"] },
            { answer: "to", letters: ["o", "t"] },
            { answer: "become", letters: ["e", "e", "o", "m", "c", "b"] },
            { answer: "more", letters: ["r", "e", "o", "m"] },
            {
              answer: "confident",
              letters: ["o", "n", "e", "t", "f", "c", "n", "i", "d"],
            },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Everybody has to start somewhere",
          speakWhenDoneTr: "Herkes bir yerden başlamalı.",
          words: [
            {
              answer: "everybody",
              letters: ["b", "y", "r", "o", "d", "v", "e", "y", "e"],
            },
            { answer: "has", letters: ["a", "h", "s"] },
            { answer: "to", letters: ["o", "t"] },
            { answer: "start", letters: ["a", "s", "t", "r", "t"] },
            {
              answer: "somewhere",
              letters: ["e", "o", "h", "r", "w", "e", "e", "m", "s"],
            },
          ],
        },
      ],
    },
  },
  {
    id: "b1-speaking-the-day-we-moved",
    level: "B1",
    title: "Taşınma Günü",
    titleEn: "The Day We Moved",
    summaryTr: "Taşınma telaşı, yardım isteme ve yeni başlangıç.",
    glossary: {
      already: "çoktan",
      enormous: "kocaman",
      labels: "etiketler",
      mind: "(never mind) boş ver",
      mixed: "(mixed up) karıştırdı",
      plates: "tabaklar",
      yet: "henüz",
    },
    model: {
      contactName: "Furkan",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "12:03",
          text: "Where shall I put this enormous box?",
          textTr: "Bu kocaman kutuyu nereye koyayım?",
        },
        {
          id: "m2",
          sender: "me",
          time: "12:05",
          text: "In the bedroom, please. Be careful, it's full of plates!",
          textTr: "Yatak odasına, lütfen. Dikkat et, tabak dolu!",
        },
        {
          id: "m3",
          sender: "them",
          time: "12:07",
          text: "Then why does it say winter clothes?",
          textTr: "O zaman üstünde neden kışlık giysiler yazıyor?",
        },
        {
          id: "m4",
          sender: "me",
          time: "12:08",
          text: "Oh dear, I must have mixed up the labels.",
          textTr: "Eyvah, etiketleri karıştırmış olmalıyım.",
        },
        {
          id: "m5",
          sender: "them",
          time: "12:10",
          text: "Never mind. Have you met any of your new neighbours yet?",
          textTr: "Boş ver. Yeni komşularından biriyle tanıştın mı?",
        },
        {
          id: "m6",
          sender: "me",
          time: "12:11",
          text: "Not yet, but someone has already left us a cake at the door!",
          textTr:
            "Henüz değil ama biri kapıya bizim için bir kek bırakmış bile!",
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
            prompt: "How many times have you moved house?",
            promptTr: "Kaç kez taşındın?",
          },
          {
            id: "p2",
            prompt: "What is the hardest part of moving?",
            promptTr: "Taşınmanın en zor yanı nedir?",
          },
          {
            id: "p3",
            prompt: "What would you throw away before moving?",
            promptTr: "Taşınmadan önce neleri atardın?",
          },
          {
            id: "p4",
            prompt: "What makes a house feel like home?",
            promptTr: "Bir evi yuva yapan nedir?",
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
            prompt: "Ask friends to help you move.",
            promptTr: "Arkadaşlarından taşınmana yardım etmelerini iste.",
          },
          {
            id: "b2",
            prompt: "Tell the movers where to put things.",
            promptTr: "Nakliyecilere eşyaları nereye koyacaklarını söyle.",
          },
          {
            id: "b3",
            prompt: "Describe the first night in a new home.",
            promptTr: "Yeni bir evdeki ilk geceyi anlat.",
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
            prompt: "Do you keep old things or throw them away?",
            promptTr: "Eski eşyaları saklar mısın, atar mısın?",
          },
          {
            id: "c2",
            prompt: "Would you like to move to another city?",
            promptTr: "Başka bir şehre taşınmak ister misin?",
          },
          {
            id: "c3",
            prompt: "How would you welcome a new neighbour?",
            promptTr: "Yeni bir komşuyu nasıl karşılardın?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "I must have mixed up the labels",
          speakWhenDoneTr: "Etiketleri karıştırmış olmalıyım.",
          words: [
            { answer: "i", letters: ["i"] },
            { answer: "must", letters: ["u", "s", "m", "t"] },
            { answer: "have", letters: ["e", "h", "a", "v"] },
            { answer: "mixed", letters: ["x", "m", "d", "i", "e"] },
            { answer: "up", letters: ["p", "u"] },
            { answer: "the", letters: ["h", "e", "t"] },
            { answer: "labels", letters: ["e", "b", "l", "a", "s", "l"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Someone has left a cake at the door",
          speakWhenDoneTr: "Biri kapıya bir kek bırakmış.",
          words: [
            { answer: "someone", letters: ["o", "m", "s", "e", "o", "e", "n"] },
            { answer: "has", letters: ["s", "a", "h"] },
            { answer: "left", letters: ["t", "l", "e", "f"] },
            { answer: "a", letters: ["a"] },
            { answer: "cake", letters: ["k", "e", "c", "a"] },
            { answer: "at", letters: ["t", "a"] },
            { answer: "the", letters: ["h", "t", "e"] },
            { answer: "door", letters: ["o", "r", "o", "d"] },
          ],
        },
      ],
    },
  },
  {
    id: "b1-speaking-learning-to-take-better-photos",
    level: "B1",
    title: "Fotoğraf Kursu",
    titleEn: "Learning to Take Better Photos",
    summaryTr: "Fotoğraf çekme ipuçları alma.",
    glossary: {
      behind: "arkasında",
      dark: "karanlık",
      exactly: "aynen",
      instead: "(instead of) yerine",
      practise: "pratik yapmak",
      wrong: "yanlış",
      zooming: "yakınlaştırma",
    },
    model: {
      contactName: "Dylan",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "18:46",
          text: "Your pictures are nice, but they're all a little dark.",
          textTr: "Fotoğrafların güzel ama hepsi biraz karanlık.",
        },
        {
          id: "m2",
          sender: "me",
          time: "18:47",
          text: "I know. What am I doing wrong?",
          textTr: "Biliyorum. Neyi yanlış yapıyorum?",
        },
        {
          id: "m3",
          sender: "them",
          time: "18:48",
          text: "You're standing with the sun in front of you.",
          textTr: "Güneşi önüne alarak duruyorsun.",
        },
        {
          id: "m4",
          sender: "me",
          time: "18:49",
          text: "So I should have the light behind me?",
          textTr: "Yani ışık arkamda mı olmalı?",
        },
        {
          id: "m5",
          sender: "them",
          time: "18:50",
          text: "Exactly. And get closer to people instead of zooming in.",
          textTr: "Aynen. Bir de yakınlaştırmak yerine insanlara yaklaş.",
        },
        {
          id: "m6",
          sender: "me",
          time: "18:52",
          text: "Thanks. I'm going to practise at the market tomorrow.",
          textTr: "Teşekkürler. Yarın pazarda pratik yapacağım.",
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
            prompt: "What do you like taking photos of?",
            promptTr: "Neyin fotoğrafını çekmeyi seversin?",
          },
          {
            id: "p2",
            prompt: "Describe your favourite photo.",
            promptTr: "En sevdiğin fotoğrafı anlat.",
          },
          {
            id: "p3",
            prompt: "Do you like having your photo taken?",
            promptTr: "Fotoğrafının çekilmesini sever misin?",
          },
          {
            id: "p4",
            prompt: "What skill are you trying to improve?",
            promptTr: "Hangi becerini geliştirmeye çalışıyorsun?",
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
            prompt: "Teach someone a skill you have.",
            promptTr: "Birine sahip olduğun bir beceriyi öğret.",
          },
          {
            id: "b2",
            prompt: "Give kind advice about someone's work.",
            promptTr: "Birinin çalışması hakkında nazikçe tavsiye ver.",
          },
          {
            id: "b3",
            prompt: "Describe a photo from your childhood.",
            promptTr: "Çocukluğundan bir fotoğrafı anlat.",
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
            prompt: "Do we take too many photos?",
            promptTr: "Çok fazla fotoğraf mı çekiyoruz?",
          },
          {
            id: "c2",
            prompt: "Is it rude to photograph strangers?",
            promptTr: "Yabancıların fotoğrafını çekmek kaba mıdır?",
          },
          {
            id: "c3",
            prompt: "Do you print your photos?",
            promptTr: "Fotoğraflarını bastırır mısın?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "What am I doing wrong",
          speakWhenDoneTr: "Neyi yanlış yapıyorum?",
          words: [
            { answer: "what", letters: ["h", "a", "w", "t"] },
            { answer: "am", letters: ["m", "a"] },
            { answer: "i", letters: ["i"] },
            { answer: "doing", letters: ["g", "n", "o", "d", "i"] },
            { answer: "wrong", letters: ["o", "g", "n", "w", "r"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "You should have the light behind you",
          speakWhenDoneTr: "Işık arkanda olmalı.",
          words: [
            { answer: "you", letters: ["o", "u", "y"] },
            { answer: "should", letters: ["o", "u", "l", "h", "d", "s"] },
            { answer: "have", letters: ["h", "v", "a", "e"] },
            { answer: "the", letters: ["h", "t", "e"] },
            { answer: "light", letters: ["l", "g", "t", "i", "h"] },
            { answer: "behind", letters: ["i", "d", "n", "b", "h", "e"] },
            { answer: "you", letters: ["o", "y", "u"] },
          ],
        },
      ],
    },
  },
  {
    id: "b1-speaking-someone-found-my-wallet",
    level: "B1",
    title: "Kayıp Cüzdan",
    titleEn: "Someone Found My Wallet",
    summaryTr: "Kaybolan eşyayı bulan kişiyle iletişim kurma.",
    glossary: {
      bench: "oturma bankı",
      dropped: "düşürdü",
      identity: "kimlik",
      inside: "içinde",
      lying: "duran, yatan",
      sure: "emin",
      wallet: "cüzdan",
    },
    model: {
      contactName: "Harry",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "10:03",
          text: "Hello, I think I've found your wallet.",
          textTr: "Merhaba, sanırım cüzdanınızı buldum.",
        },
        {
          id: "m2",
          sender: "me",
          time: "10:05",
          text: "Really? I've been looking for it all day! Where was it?",
          textTr: "Gerçekten mi? Bütün gün onu aradım! Neredeydi?",
        },
        {
          id: "m3",
          sender: "them",
          time: "10:06",
          text: "It was lying under a bench outside the station.",
          textTr: "İstasyonun önünde bir bankın altında duruyordu.",
        },
        {
          id: "m4",
          sender: "me",
          time: "10:07",
          text: "I must have dropped it when I sat down to call my mother.",
          textTr: "Annemi aramak için oturduğumda düşürmüş olmalıyım.",
        },
        {
          id: "m5",
          sender: "them",
          time: "10:09",
          text: "Could you tell me what's inside, just to be sure?",
          textTr: "Emin olmak için içinde ne olduğunu söyler misiniz?",
        },
        {
          id: "m6",
          sender: "me",
          time: "10:10",
          text: "My identity card, two bank cards and a photo of my cat.",
          textTr: "Kimliğim, iki banka kartım ve kedimin fotoğrafı.",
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
            prompt: "Have you ever lost your wallet or phone?",
            promptTr: "Hiç cüzdanını veya telefonunu kaybettin mi?",
          },
          {
            id: "p2",
            prompt: "Have you ever found something in the street?",
            promptTr: "Sokakta hiç bir şey buldun mu?",
          },
          {
            id: "p3",
            prompt: "What is in your wallet?",
            promptTr: "Cüzdanında neler bulunur?",
          },
          {
            id: "p4",
            prompt: "Are most people honest?",
            promptTr: "İnsanların çoğu dürüst müdür?",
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
            prompt: "Thank someone who has found your phone.",
            promptTr: "Telefonunu bulan birine teşekkür et.",
          },
          {
            id: "b2",
            prompt: "Report a lost item to the police.",
            promptTr: "Kayıp bir eşyayı polise bildir.",
          },
          {
            id: "b3",
            prompt: "Describe a time when a stranger was kind.",
            promptTr: "Bir yabancının nazik davrandığı bir anı anlat.",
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
            prompt: "Should you give a reward for a lost item?",
            promptTr: "Kayıp eşya için ödül verilmeli mi?",
          },
          {
            id: "c2",
            prompt: "What would be hardest to replace?",
            promptTr: "Yerine konması en zor şey ne olurdu?",
          },
          {
            id: "c3",
            prompt: "How do you keep your things safe?",
            promptTr: "Eşyalarını nasıl güvende tutarsın?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "I have been looking for it all day",
          speakWhenDoneTr: "Bütün gün onu aradım.",
          words: [
            { answer: "i", letters: ["i"] },
            { answer: "have", letters: ["e", "v", "h", "a"] },
            { answer: "been", letters: ["e", "b", "e", "n"] },
            { answer: "looking", letters: ["n", "i", "l", "g", "o", "k", "o"] },
            { answer: "for", letters: ["r", "o", "f"] },
            { answer: "it", letters: ["t", "i"] },
            { answer: "all", letters: ["l", "l", "a"] },
            { answer: "day", letters: ["a", "y", "d"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "It was lying under a bench",
          speakWhenDoneTr: "Bir bankın altında duruyordu.",
          words: [
            { answer: "it", letters: ["t", "i"] },
            { answer: "was", letters: ["a", "w", "s"] },
            { answer: "lying", letters: ["g", "l", "y", "i", "n"] },
            { answer: "under", letters: ["d", "e", "u", "n", "r"] },
            { answer: "a", letters: ["a"] },
            { answer: "bench", letters: ["c", "b", "h", "n", "e"] },
          ],
        },
      ],
    },
  },
  {
    id: "b1-speaking-country-life-or-city-life",
    level: "B1",
    title: "Köy mü, Şehir mi?",
    titleEn: "Country Life or City Life?",
    summaryTr: "Şehir ve kırsal yaşamı karşılaştırma.",
    glossary: {
      bored: "sıkılmış",
      enough: "yeterince",
      manage: "idare etmek",
      otherwise: "onun dışında",
      regret: "pişman olmak",
      slower: "daha yavaş",
    },
    model: {
      contactName: "Frank",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "13:38",
          text: "Do you ever regret leaving the city?",
          textTr: "Şehirden ayrıldığına hiç pişman oldun mu?",
        },
        {
          id: "m2",
          sender: "me",
          time: "13:40",
          text: "Only when I want to go to a concert. Otherwise, I love it here.",
          textTr:
            "Sadece konsere gitmek istediğimde. Onun dışında burayı seviyorum.",
        },
        {
          id: "m3",
          sender: "them",
          time: "13:42",
          text: "I'd be bored after a week without shops and cafes.",
          textTr: "Ben dükkânlar ve kafeler olmadan bir haftada sıkılırdım.",
        },
        {
          id: "m4",
          sender: "me",
          time: "13:43",
          text: "I thought so too, but there's always something to do in the garden.",
          textTr:
            "Ben de öyle sanıyordum ama bahçede her zaman yapacak bir şey var.",
        },
        {
          id: "m5",
          sender: "them",
          time: "13:44",
          text: "What about work? Is the internet fast enough?",
          textTr: "Peki ya iş? İnternet yeterince hızlı mı?",
        },
        {
          id: "m6",
          sender: "me",
          time: "13:46",
          text: "It's slower than in the city, but I can manage.",
          textTr: "Şehirdekinden yavaş ama idare ediyorum.",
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
            prompt: "Would you rather live in a city or in the country?",
            promptTr: "Şehirde mi, kırsalda mı yaşamayı yeğlersin?",
          },
          {
            id: "p2",
            prompt: "What do you like about city life?",
            promptTr: "Şehir hayatında neyi seversin?",
          },
          {
            id: "p3",
            prompt: "What are the problems of living in a village?",
            promptTr: "Köyde yaşamanın sorunları neler?",
          },
          {
            id: "p4",
            prompt: "Have you ever regretted a decision?",
            promptTr: "Hiç bir kararından pişman oldun mu?",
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
            prompt: "Persuade a city person to move to a village.",
            promptTr: "Şehirli birini köye taşınmaya ikna et.",
          },
          {
            id: "b2",
            prompt: "Describe your perfect weekend in the country.",
            promptTr: "Kırsalda mükemmel bir hafta sonunu anlat.",
          },
          {
            id: "b3",
            prompt: "Compare the people in cities and villages.",
            promptTr: "Şehirdeki ve köydeki insanları karşılaştır.",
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
            prompt: "Is it better for children to grow up in the country?",
            promptTr: "Çocukların kırsalda büyümesi daha mı iyi?",
          },
          {
            id: "c2",
            prompt: "Could you grow your own food?",
            promptTr: "Kendi yiyeceğini yetiştirebilir misin?",
          },
          {
            id: "c3",
            prompt: "Why are villages getting smaller?",
            promptTr: "Köyler neden küçülüyor?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "I would be bored after a week",
          speakWhenDoneTr: "Bir hafta sonra sıkılırdım.",
          words: [
            { answer: "i", letters: ["i"] },
            { answer: "would", letters: ["o", "w", "d", "l", "u"] },
            { answer: "be", letters: ["e", "b"] },
            { answer: "bored", letters: ["e", "o", "d", "r", "b"] },
            { answer: "after", letters: ["a", "f", "r", "e", "t"] },
            { answer: "a", letters: ["a"] },
            { answer: "week", letters: ["e", "e", "w", "k"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Do you regret leaving the city",
          speakWhenDoneTr: "Şehirden ayrıldığına pişman mısın?",
          words: [
            { answer: "do", letters: ["o", "d"] },
            { answer: "you", letters: ["u", "o", "y"] },
            { answer: "regret", letters: ["t", "r", "e", "e", "r", "g"] },
            { answer: "leaving", letters: ["v", "a", "e", "g", "n", "i", "l"] },
            { answer: "the", letters: ["e", "t", "h"] },
            { answer: "city", letters: ["i", "t", "c", "y"] },
          ],
        },
      ],
    },
  },
  {
    id: "b1-speaking-buying-a-second-hand-bike",
    level: "B1",
    title: "İkinci El Alışveriş",
    titleEn: "Buying a Second-Hand Bike",
    summaryTr: "İkinci el ürün için soru sorma ve pazarlık yapma.",
    glossary: {
      accept: "kabul etmek",
      available: "müsait, satılık",
      condition: "durum",
      final: "son",
      lower: "daha düşük",
      nowhere: "hiçbir yer",
      offer: "teklif",
    },
    model: {
      contactName: "Seller Joe",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "me",
          time: "11:36",
          text: "Hi, I'm calling about the bike. Is it still available?",
          textTr: "Merhaba, bisiklet için arıyorum. Hâlâ satılık mı?",
        },
        {
          id: "m2",
          sender: "them",
          time: "11:37",
          text: "Yes, it is. I've had it for two years, and it's in good condition.",
          textTr: "Evet. İki yıldır bende ve iyi durumda.",
        },
        {
          id: "m3",
          sender: "me",
          time: "11:39",
          text: "Why are you selling it?",
          textTr: "Neden satıyorsunuz?",
        },
        {
          id: "m4",
          sender: "them",
          time: "11:40",
          text: "I've moved to the top floor, and there's nowhere to keep it.",
          textTr: "En üst kata taşındım ve koyacak yer yok.",
        },
        {
          id: "m5",
          sender: "me",
          time: "11:41",
          text: "I see. Would you accept a lower price if I came today?",
          textTr:
            "Anladım. Bugün gelsem daha düşük bir fiyatı kabul eder misiniz?",
        },
        {
          id: "m6",
          sender: "them",
          time: "11:43",
          text: "I could take off fifteen euros, but that's my final offer.",
          textTr: "On beş avro düşebilirim ama bu son teklifim.",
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
            prompt: "Do you buy second-hand things?",
            promptTr: "İkinci el eşya alır mısın?",
          },
          {
            id: "p2",
            prompt: "Have you ever sold something online?",
            promptTr: "İnternette hiç bir şey sattın mı?",
          },
          {
            id: "p3",
            prompt: "Are you good at bargaining?",
            promptTr: "Pazarlıkta iyi misin?",
          },
          {
            id: "p4",
            prompt: "What would you never buy second-hand?",
            promptTr: "Neyi asla ikinci el almazsın?",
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
            prompt: "Sell something you own to a partner.",
            promptTr: "Sahip olduğun bir şeyi karşındakine sat.",
          },
          {
            id: "b2",
            prompt: "Ask for a lower price politely.",
            promptTr: "Kibarca indirim iste.",
          },
          {
            id: "b3",
            prompt: "Describe a bargain you once found.",
            promptTr: "Bir zamanlar bulduğun bir kelepiri anlat.",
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
            prompt: "Do people buy too many new things?",
            promptTr: "İnsanlar çok mu yeni eşya alıyor?",
          },
          {
            id: "c2",
            prompt: "Is it safe to buy from strangers online?",
            promptTr: "İnternette yabancılardan alışveriş yapmak güvenli mi?",
          },
          {
            id: "c3",
            prompt: "What could you sell from your home today?",
            promptTr: "Bugün evinden ne satabilirsin?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Is the bike still available",
          speakWhenDoneTr: "Bisiklet hâlâ satılık mı?",
          words: [
            { answer: "is", letters: ["s", "i"] },
            { answer: "the", letters: ["h", "e", "t"] },
            { answer: "bike", letters: ["e", "i", "k", "b"] },
            { answer: "still", letters: ["l", "i", "t", "s", "l"] },
            {
              answer: "available",
              letters: ["v", "a", "i", "e", "a", "b", "a", "l", "l"],
            },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Would you accept a lower price",
          speakWhenDoneTr: "Daha düşük bir fiyatı kabul eder misiniz?",
          words: [
            { answer: "would", letters: ["w", "u", "o", "l", "d"] },
            { answer: "you", letters: ["u", "o", "y"] },
            { answer: "accept", letters: ["c", "a", "c", "e", "t", "p"] },
            { answer: "a", letters: ["a"] },
            { answer: "lower", letters: ["e", "l", "w", "r", "o"] },
            { answer: "price", letters: ["r", "i", "c", "p", "e"] },
          ],
        },
      ],
    },
  },
  {
    id: "b1-speaking-making-up-after-an-argument",
    level: "B1",
    title: "Arkadaşlar Arasında Anlaşmazlık",
    titleEn: "Making Up After an Argument",
    summaryTr: "Tartışma sonrası barışma ve duyguları ifade etme.",
    glossary: {
      either: "(olumsuz) de, da",
      forget: "unutmak",
      honest: "(to be honest) açıkçası",
      hurt: "kırgın",
      ignored: "görmezden geldi",
      shouted: "bağırdı",
    },
    model: {
      contactName: "Koray",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "me",
          time: "14:10",
          text: "Koray, can we talk? I feel bad about what I said yesterday.",
          textTr:
            "Koray, konuşabilir miyiz? Dün söylediklerim için kendimi kötü hissediyorum.",
        },
        {
          id: "m2",
          sender: "them",
          time: "14:11",
          text: "I was quite hurt, to be honest.",
          textTr: "Açıkçası oldukça kırıldım.",
        },
        {
          id: "m3",
          sender: "me",
          time: "14:13",
          text: "I shouldn't have shouted at you in front of everyone.",
          textTr: "Herkesin önünde sana bağırmamalıydım.",
        },
        {
          id: "m4",
          sender: "them",
          time: "14:15",
          text: "No, you shouldn't have. But I shouldn't have ignored your calls either.",
          textTr:
            "Evet, bağırmamalıydın. Ama ben de aramalarını görmezden gelmemeliydim.",
        },
        {
          id: "m5",
          sender: "me",
          time: "14:16",
          text: "I was worried because you were so late.",
          textTr: "Çok geç kaldığın için endişelenmiştim.",
        },
        {
          id: "m6",
          sender: "them",
          time: "14:17",
          text: "I understand now. Let's forget about it and get some lunch.",
          textTr: "Şimdi anlıyorum. Unutalım bunu ve öğle yemeği yiyelim.",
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
            prompt: "What do friends usually argue about?",
            promptTr: "Arkadaşlar genelde ne hakkında tartışır?",
          },
          {
            id: "p2",
            prompt: "How do you make up after an argument?",
            promptTr: "Bir tartışmadan sonra nasıl barışırsın?",
          },
          {
            id: "p3",
            prompt: "Have you ever lost a friend?",
            promptTr: "Hiç bir arkadaşını kaybettin mi?",
          },
          {
            id: "p4",
            prompt: "Do you find it easy to forgive people?",
            promptTr: "İnsanları affetmek sana kolay gelir mi?",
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
            prompt: "Apologise for something you said.",
            promptTr: "Söylediğin bir şey için özür dile.",
          },
          {
            id: "b2",
            prompt: "Help two friends who are not speaking.",
            promptTr: "Birbiriyle konuşmayan iki arkadaşa yardım et.",
          },
          {
            id: "b3",
            prompt: "Say what you should have done differently.",
            promptTr: "Neyi farklı yapmalıydın, söyle.",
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
            prompt: "Is it healthy to argue sometimes?",
            promptTr: "Bazen tartışmak sağlıklı mıdır?",
          },
          {
            id: "c2",
            prompt: "Do you say sorry first?",
            promptTr: "Önce sen mi özür dilersin?",
          },
          {
            id: "c3",
            prompt: "What is more important, being right or being kind?",
            promptTr: "Haklı olmak mı, nazik olmak mı daha önemli?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "I should not have shouted at you",
          speakWhenDoneTr: "Sana bağırmamalıydım.",
          words: [
            { answer: "i", letters: ["i"] },
            { answer: "should", letters: ["s", "h", "d", "o", "u", "l"] },
            { answer: "not", letters: ["t", "o", "n"] },
            { answer: "have", letters: ["h", "e", "a", "v"] },
            { answer: "shouted", letters: ["t", "d", "e", "s", "h", "u", "o"] },
            { answer: "at", letters: ["t", "a"] },
            { answer: "you", letters: ["u", "y", "o"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Let us forget about it",
          speakWhenDoneTr: "Unutalım bunu.",
          words: [
            { answer: "let", letters: ["l", "t", "e"] },
            { answer: "us", letters: ["s", "u"] },
            { answer: "forget", letters: ["r", "g", "t", "f", "o", "e"] },
            { answer: "about", letters: ["b", "o", "u", "t", "a"] },
            { answer: "it", letters: ["t", "i"] },
          ],
        },
      ],
    },
  },
  {
    id: "b1-speaking-life-in-twenty-years",
    level: "B1",
    title: "Gelecekten Beklentiler",
    titleEn: "Life in Twenty Years",
    summaryTr: "Gelecekle ilgili tahminler yapma.",
    glossary: {
      hope: "ummak",
      perhaps: "belki",
      probably: "muhtemelen",
      replace: "yerini almak",
      robots: "robotlar",
    },
    model: {
      contactName: "Aras",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "13:43",
          text: "Where do you think you'll be in twenty years?",
          textTr: "Sence yirmi yıl sonra nerede olacaksın?",
        },
        {
          id: "m2",
          sender: "me",
          time: "13:44",
          text: "I'll probably be living by the sea with a big garden.",
          textTr:
            "Muhtemelen deniz kenarında, büyük bir bahçeyle yaşıyor olacağım.",
        },
        {
          id: "m3",
          sender: "them",
          time: "13:45",
          text: "Do you think robots will do all our work by then?",
          textTr: "Sence o zamana kadar bütün işimizi robotlar mı yapacak?",
        },
        {
          id: "m4",
          sender: "me",
          time: "13:46",
          text: "Perhaps some of it, but they won't replace nurses or teachers.",
          textTr:
            "Belki bir kısmını ama hemşirelerin veya öğretmenlerin yerini almayacaklar.",
        },
        {
          id: "m5",
          sender: "them",
          time: "13:47",
          text: "I hope you're right, because I'm studying to be a teacher!",
          textTr: "Umarım haklısındır, çünkü öğretmen olmak için okuyorum!",
        },
        {
          id: "m6",
          sender: "me",
          time: "13:49",
          text: "Then learn something new every year, and you'll be fine.",
          textTr: "O zaman her yıl yeni bir şey öğren, bir sorun yaşamazsın.",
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
            prompt: "Where will you be in ten years?",
            promptTr: "On yıl sonra nerede olacaksın?",
          },
          {
            id: "p2",
            prompt: "How will people travel in the future?",
            promptTr: "İnsanlar gelecekte nasıl seyahat edecek?",
          },
          {
            id: "p3",
            prompt: "Which jobs can robots do well?",
            promptTr: "Robotlar hangi işleri iyi yapabilir?",
          },
          {
            id: "p4",
            prompt: "What will your city be like in twenty years?",
            promptTr: "Şehrin yirmi yıl sonra nasıl olacak?",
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
            prompt: "Make five predictions about the future.",
            promptTr: "Gelecekle ilgili beş tahminde bulun.",
          },
          {
            id: "b2",
            prompt: "Leave a voice message for your future self.",
            promptTr: "Gelecekteki kendine sesli mesaj bırak.",
          },
          {
            id: "b3",
            prompt: "Convince a friend that the future will be good.",
            promptTr: "Bir arkadaşını geleceğin güzel olacağına ikna et.",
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
            prompt: "Are you optimistic about the future?",
            promptTr: "Gelecek konusunda iyimser misin?",
          },
          {
            id: "c2",
            prompt: "Would you like to know your future?",
            promptTr: "Geleceğini bilmek ister miydin?",
          },
          {
            id: "c3",
            prompt: "Would you travel into space?",
            promptTr: "Uzaya gider miydin?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Robots will not replace teachers",
          speakWhenDoneTr: "Robotlar öğretmenlerin yerini almayacak.",
          words: [
            { answer: "robots", letters: ["r", "o", "t", "s", "b", "o"] },
            { answer: "will", letters: ["w", "l", "i", "l"] },
            { answer: "not", letters: ["t", "o", "n"] },
            { answer: "replace", letters: ["c", "e", "p", "a", "l", "r", "e"] },
            {
              answer: "teachers",
              letters: ["s", "h", "e", "e", "t", "a", "c", "r"],
            },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "I will probably live by the sea",
          speakWhenDoneTr: "Muhtemelen deniz kenarında yaşayacağım.",
          words: [
            { answer: "i", letters: ["i"] },
            { answer: "will", letters: ["l", "w", "i", "l"] },
            {
              answer: "probably",
              letters: ["y", "o", "r", "b", "b", "l", "a", "p"],
            },
            { answer: "live", letters: ["e", "v", "l", "i"] },
            { answer: "by", letters: ["y", "b"] },
            { answer: "the", letters: ["h", "t", "e"] },
            { answer: "sea", letters: ["e", "s", "a"] },
          ],
        },
      ],
    },
  },
];
