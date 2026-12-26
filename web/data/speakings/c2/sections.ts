import type { SpeakingSection } from "@/data/speakings/types";

export const c2SpeakingSections: SpeakingSection[] = [
  {
    id: "c2-speaking-how-much-truth",
    level: "C2",
    title: "Gerçeğin Dozu",
    titleEn: "How Much Truth?",
    summaryTr:
      "Hastaya gerçeği ne ölçüde söylemek gerektiği üzerine bir sohbet.",
    glossary: {
      chart: "hasta dosyası",
      drowning: "boğulan",
      forecast: "tahmin",
      outright: "açık açık",
      percentages: "yüzdeler",
      permission: "izin",
      steer: "yön vermek",
    },
    model: {
      contactName: "Oncologist Merrick",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "12:25",
          text: "She asked me outright whether she would see the spring.",
          textTr: "Bana baharı görüp görmeyeceğini açık açık sordu.",
        },
        {
          id: "m2",
          sender: "me",
          time: "12:27",
          text: "And you hid behind percentages, I take it.",
          textTr: "Sen de yüzdelerin arkasına saklandın, anlaşılan.",
        },
        {
          id: "m3",
          sender: "them",
          time: "12:29",
          text: "Percentages are honest. They simply don't answer the question.",
          textTr: "Yüzdeler dürüsttür. Yalnızca soruya cevap vermezler.",
        },
        {
          id: "m4",
          sender: "me",
          time: "12:31",
          text: "Perhaps she wasn't asking for a forecast so much as for permission to be afraid.",
          textTr: "Belki de bir tahminden çok, korkmak için izin istiyordu.",
        },
        {
          id: "m5",
          sender: "them",
          time: "12:33",
          text: "In which case I handed an umbrella to somebody who was drowning.",
          textTr: "O hâlde boğulmakta olan birine şemsiye uzatmışım.",
        },
        {
          id: "m6",
          sender: "me",
          time: "12:35",
          text: "Go back tomorrow without the chart, and let her steer.",
          textTr:
            "Yarın dosyasız geri dön ve yönü onun belirlemesine izin ver.",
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
            prompt: "Is withholding the truth ever an act of kindness?",
            promptTr: "Gerçeği saklamak hiç bir iyilik olabilir mi?",
          },
          {
            id: "p2",
            prompt: "How much would you want to know about your own future?",
            promptTr: "Kendi geleceğin hakkında ne kadarını bilmek isterdin?",
          },
          {
            id: "p3",
            prompt: "What do people really ask when they ask for facts?",
            promptTr: "İnsanlar gerçekleri sorarken aslında neyi sorar?",
          },
          {
            id: "p4",
            prompt: "Recall a truth that was told to you badly.",
            promptTr: "Sana kötü biçimde söylenmiş bir gerçeği hatırla.",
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
            prompt: "Answer a question that has no good answer.",
            promptTr: "İyi bir cevabı olmayan bir soruyu yanıtla.",
          },
          {
            id: "b2",
            prompt: "Teach a young doctor how to listen.",
            promptTr: "Genç bir doktora dinlemeyi öğret.",
          },
          {
            id: "b3",
            prompt: "Argue that patients deserve the whole truth.",
            promptTr: "Hastaların gerçeğin tamamını hak ettiğini savun.",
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
            prompt: "Can statistics be a hiding place?",
            promptTr: "İstatistikler bir saklanma yeri olabilir mi?",
          },
          {
            id: "c2",
            prompt: "Is false hope still hope?",
            promptTr: "Boş umut yine de umut mudur?",
          },
          {
            id: "c3",
            prompt: "Who should steer the conversation?",
            promptTr: "Konuşmayı kim yönlendirmeli?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "She was asking for permission to be afraid",
          speakWhenDoneTr: "Korkmak için izin istiyordu.",
          words: [
            { answer: "she", letters: ["h", "e", "s"] },
            { answer: "was", letters: ["s", "a", "w"] },
            { answer: "asking", letters: ["i", "g", "n", "a", "k", "s"] },
            { answer: "for", letters: ["r", "f", "o"] },
            {
              answer: "permission",
              letters: ["r", "i", "p", "m", "e", "s", "s", "o", "n", "i"],
            },
            { answer: "to", letters: ["o", "t"] },
            { answer: "be", letters: ["e", "b"] },
            { answer: "afraid", letters: ["i", "d", "a", "f", "r", "a"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Percentages do not answer the question",
          speakWhenDoneTr: "Yüzdeler soruya cevap vermez.",
          words: [
            {
              answer: "percentages",
              letters: ["t", "c", "g", "s", "e", "e", "p", "e", "n", "r", "a"],
            },
            { answer: "do", letters: ["o", "d"] },
            { answer: "not", letters: ["t", "o", "n"] },
            { answer: "answer", letters: ["e", "r", "a", "w", "s", "n"] },
            { answer: "the", letters: ["h", "e", "t"] },
            {
              answer: "question",
              letters: ["e", "o", "s", "i", "n", "t", "q", "u"],
            },
          ],
        },
      ],
    },
  },
  {
    id: "c2-speaking-the-limits-of-irony",
    level: "C2",
    title: "İroninin Sınırları",
    titleEn: "The Limits of Irony",
    summaryTr: "Mizahın gücü ve sorumluluğu üzerine ince bir tartışma.",
    glossary: {
      approvingly: "onaylayarak",
      inflate: "şişirmek",
      mercy: "lütuf",
      outflanked: "arkadan kuşatılmış",
      parody: "parodi",
      preaches: "vaaz verir",
      puncture: "söndürmek, delmek",
      sane: "aklı başında",
      satire: "hiciv",
    },
    model: {
      contactName: "Satirist Barnaby",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "08:24",
          text: "They've printed my parody as fact, and the minister is quoting it approvingly.",
          textTr:
            "Parodimi gerçekmiş gibi basmışlar ve bakan onu onaylayarak alıntılıyor.",
        },
        {
          id: "m2",
          sender: "me",
          time: "08:26",
          text: "There's a certain perfection in that. You've been outflanked by reality.",
          textTr:
            "Bunda belli bir kusursuzluk var. Gerçeklik seni arkadan kuşattı.",
        },
        {
          id: "m3",
          sender: "them",
          time: "08:27",
          text: "It's hardly amusing. I meant to puncture the idea, not to inflate it.",
          textTr:
            "Hiç de eğlenceli değil. Fikri söndürmek istemiştim, şişirmek değil.",
        },
        {
          id: "m4",
          sender: "me",
          time: "08:28",
          text: "Satire preaches to those who already get the joke. It always has.",
          textTr: "Hiciv, espriyi zaten anlayanlara vaaz verir. Hep öyleydi.",
        },
        {
          id: "m5",
          sender: "them",
          time: "08:29",
          text: "Then what earthly use is it?",
          textTr: "O zaman ne işe yarar Allah aşkına?",
        },
        {
          id: "m6",
          sender: "me",
          time: "08:31",
          text: "It reminds the sane that they aren't alone, which is no small mercy.",
          textTr:
            "Aklı başında olanlara yalnız olmadıklarını hatırlatır, bu da az lütuf değildir.",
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
            prompt: "Is there a subject that should never be joked about?",
            promptTr: "Asla şakası yapılmaması gereken bir konu var mı?",
          },
          {
            id: "p2",
            prompt: "Can satire change anything?",
            promptTr: "Hiciv bir şeyi değiştirebilir mi?",
          },
          {
            id: "p3",
            prompt: "Why is irony so easily missed in writing?",
            promptTr: "İroni yazıda neden bu kadar kolay kaçırılır?",
          },
          {
            id: "p4",
            prompt: "Recount a joke that went badly wrong.",
            promptTr: "Fena hâlde ters giden bir şakayı anlat.",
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
            prompt: "Defend a comedian who has caused offence.",
            promptTr: "Tepki çeken bir komedyeni savun.",
          },
          {
            id: "b2",
            prompt: "Praise something so highly that it becomes criticism.",
            promptTr: "Bir şeyi eleştiriye dönüşecek kadar abartılı öv.",
          },
          {
            id: "b3",
            prompt: "Explain sarcasm to someone who takes words literally.",
            promptTr: "Sözcükleri düz anlamıyla alan birine iğnelemeyi açıkla.",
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
            prompt: "Does laughter disarm or distract?",
            promptTr: "Gülmek silahsızlandırır mı, dikkat mi dağıtır?",
          },
          {
            id: "c2",
            prompt: "Is reality beyond parody?",
            promptTr: "Gerçeklik parodiyi aştı mı?",
          },
          {
            id: "c3",
            prompt: "Who may laugh at whom?",
            promptTr: "Kim kime gülebilir?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Satire reminds the sane that they are not alone",
          speakWhenDoneTr:
            "Hiciv, aklı başında olanlara yalnız olmadıklarını hatırlatır.",
          words: [
            { answer: "satire", letters: ["t", "e", "a", "i", "r", "s"] },
            { answer: "reminds", letters: ["r", "m", "d", "s", "n", "i", "e"] },
            { answer: "the", letters: ["e", "t", "h"] },
            { answer: "sane", letters: ["s", "e", "a", "n"] },
            { answer: "that", letters: ["h", "a", "t", "t"] },
            { answer: "they", letters: ["y", "h", "e", "t"] },
            { answer: "are", letters: ["a", "e", "r"] },
            { answer: "not", letters: ["o", "t", "n"] },
            { answer: "alone", letters: ["a", "e", "o", "n", "l"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "You have been outflanked by reality",
          speakWhenDoneTr: "Gerçeklik seni arkadan kuşattı.",
          words: [
            { answer: "you", letters: ["u", "y", "o"] },
            { answer: "have", letters: ["e", "h", "v", "a"] },
            { answer: "been", letters: ["e", "n", "e", "b"] },
            {
              answer: "outflanked",
              letters: ["l", "e", "a", "f", "k", "d", "t", "n", "u", "o"],
            },
            { answer: "by", letters: ["y", "b"] },
            { answer: "reality", letters: ["i", "e", "y", "r", "l", "a", "t"] },
          ],
        },
      ],
    },
  },
  {
    id: "c2-speaking-the-silence-in-the-room",
    level: "C2",
    title: "Odadaki Sessizlik",
    titleEn: "The Silence in the Room",
    summaryTr: "Uzlaşmada sessizliğin işlevi üzerine deneyim paylaşımı.",
    glossary: {
      conviction: "inanç, kanaat",
      crawled: "(crawl out of my skin) çok rahatsız olmak",
      nerve: "soğukkanlılık, cesaret",
      resented: "içerledi",
      rushed: "(rush in) aceleyle araya girmek",
      supply: "sağlamak",
    },
    model: {
      contactName: "Mediator Soren",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "me",
          time: "16:06",
          text: "You let that silence run for a full four minutes. I nearly crawled out of my skin.",
          textTr:
            "O sessizliği tam dört dakika sürdürdün. Neredeyse çıldıracaktım.",
        },
        {
          id: "m2",
          sender: "them",
          time: "16:08",
          text: "So did they, which is why one of them finally said something true.",
          textTr:
            "Onlar da öyle, zaten bu yüzden biri sonunda doğru bir şey söyledi.",
        },
        {
          id: "m3",
          sender: "me",
          time: "16:10",
          text: "I'd have rushed in with a compromise by the second minute.",
          textTr: "Ben ikinci dakikada bir uzlaşma önerisiyle araya girerdim.",
        },
        {
          id: "m4",
          sender: "them",
          time: "16:12",
          text: "And they would have accepted it, resented it, and broken it by Friday.",
          textTr: "Onlar da kabul eder, içerler ve cumaya kadar bozarlardı.",
        },
        {
          id: "m5",
          sender: "me",
          time: "16:14",
          text: "Is it a technique, then, or merely nerve?",
          textTr: "Peki bu bir teknik mi, yoksa sadece soğukkanlılık mı?",
        },
        {
          id: "m6",
          sender: "them",
          time: "16:16",
          text: "It's the conviction that the solution isn't mine to supply.",
          textTr: "Çözümü sunmanın bana düşmediğine dair bir inanç.",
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
            prompt: "How comfortable are you with silence?",
            promptTr: "Sessizlikle aran nasıl?",
          },
          {
            id: "p2",
            prompt: "When does helping become interfering?",
            promptTr: "Yardım etmek ne zaman karışmaya dönüşür?",
          },
          {
            id: "p3",
            prompt: "Why do imposed agreements collapse?",
            promptTr: "Dayatılan anlaşmalar neden çöker?",
          },
          {
            id: "p4",
            prompt: "What do pauses reveal in a conversation?",
            promptTr: "Bir konuşmadaki duraklamalar neyi açığa çıkarır?",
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
            prompt: "Guide two rivals towards their own solution.",
            promptTr: "İki rakibi kendi çözümlerine yönlendir.",
          },
          {
            id: "b2",
            prompt: "Ask questions without ever giving advice.",
            promptTr: "Hiç tavsiye vermeden sorular sor.",
          },
          {
            id: "b3",
            prompt: "Describe a silence that said everything.",
            promptTr: "Her şeyi anlatan bir sessizliği tarif et.",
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
            prompt: "Is patience a form of courage?",
            promptTr: "Sabır bir tür cesaret midir?",
          },
          {
            id: "c2",
            prompt: "Do we fear silence?",
            promptTr: "Sessizlikten korkar mıyız?",
          },
          {
            id: "c3",
            prompt: "Can every conflict be resolved?",
            promptTr: "Her çatışma çözülebilir mi?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "The solution is not mine to supply",
          speakWhenDoneTr: "Çözümü sunmak bana düşmez.",
          words: [
            { answer: "the", letters: ["h", "t", "e"] },
            {
              answer: "solution",
              letters: ["o", "l", "u", "i", "s", "n", "o", "t"],
            },
            { answer: "is", letters: ["s", "i"] },
            { answer: "not", letters: ["o", "n", "t"] },
            { answer: "mine", letters: ["m", "n", "e", "i"] },
            { answer: "to", letters: ["o", "t"] },
            { answer: "supply", letters: ["p", "y", "p", "s", "u", "l"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "One of them finally said something true",
          speakWhenDoneTr: "Biri sonunda doğru bir şey söyledi.",
          words: [
            { answer: "one", letters: ["e", "n", "o"] },
            { answer: "of", letters: ["f", "o"] },
            { answer: "them", letters: ["m", "h", "t", "e"] },
            { answer: "finally", letters: ["n", "f", "y", "l", "l", "i", "a"] },
            { answer: "said", letters: ["s", "a", "d", "i"] },
            {
              answer: "something",
              letters: ["t", "n", "g", "i", "e", "m", "s", "h", "o"],
            },
            { answer: "true", letters: ["e", "t", "r", "u"] },
          ],
        },
      ],
    },
  },
  {
    id: "c2-speaking-the-forgers-compliment",
    level: "C2",
    title: "Sahtecinin İltifatı",
    titleEn: "The Forger's Compliment",
    summaryTr: "Özgünlük ve değer kavramları üzerine zarif bir tartışma.",
    glossary: {
      altered: "değişti",
      brushstroke: "fırça darbesi",
      canvas: "tuval",
      exposed: "açığa çıkmış",
      forger: "sahteci",
      frame: "çerçeve",
      resent: "içerlemek",
      suspect: "sanmak, şüphelenmek",
      touche: "tam isabet",
    },
    model: {
      contactName: "Auctioneer Lucien",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "11:27",
          text: "Yesterday that canvas moved people to tears. Today it's worth the price of its frame.",
          textTr:
            "Dün o tuval insanları ağlatıyordu. Bugün çerçevesinin fiyatı kadar ediyor.",
        },
        {
          id: "m2",
          sender: "me",
          time: "11:28",
          text: "And not one brushstroke has altered in the meantime.",
          textTr: "Üstelik bu arada tek bir fırça darbesi bile değişmedi.",
        },
        {
          id: "m3",
          sender: "them",
          time: "11:29",
          text: "What has altered is the story, and we sell stories, my dear.",
          textTr: "Değişen şey hikâye ve biz hikâye satarız canım.",
        },
        {
          id: "m4",
          sender: "me",
          time: "11:31",
          text: "Then the forger sold you a better one than the painter ever managed.",
          textTr:
            "O hâlde sahteci size ressamın hiç beceremediği kadar iyi bir hikâye satmış.",
        },
        {
          id: "m5",
          sender: "them",
          time: "11:33",
          text: "Touche. Still, one can't love a lie once it's exposed.",
          textTr: "Tam isabet. Yine de açığa çıkan bir yalan sevilemez.",
        },
        {
          id: "m6",
          sender: "me",
          time: "11:35",
          text: "Can't one? I rather suspect we resent having been moved without permission.",
          textTr:
            "Sevilemez mi? Bence asıl kızdığımız, iznimiz olmadan duygulandırılmış olmak.",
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
            prompt: "Why does authenticity matter to us?",
            promptTr: "Özgünlük bizim için neden önemli?",
          },
          {
            id: "p2",
            prompt: "Would you hang a brilliant fake on your wall?",
            promptTr: "Duvarına harika bir sahte tablo asar mıydın?",
          },
          {
            id: "p3",
            prompt: "What gives an object its value?",
            promptTr: "Bir nesneye değerini veren nedir?",
          },
          {
            id: "p4",
            prompt: "Have you ever been moved by something untrue?",
            promptTr: "Gerçek olmayan bir şey seni hiç duygulandırdı mı?",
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
            prompt: "Defend a forger before a jury.",
            promptTr: "Bir sahteciyi jüri önünde savun.",
          },
          {
            id: "b2",
            prompt: "Auction an ordinary object with an extraordinary story.",
            promptTr:
              "Sıradan bir nesneyi sıra dışı bir hikâyeyle açık artırmaya çıkar.",
          },
          {
            id: "b3",
            prompt: "Admit that you were completely fooled.",
            promptTr: "Tamamen kandırıldığını itiraf et.",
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
            prompt: "Is every artist a thief?",
            promptTr: "Her sanatçı bir hırsız mıdır?",
          },
          {
            id: "c2",
            prompt: "Do experts see or merely know?",
            promptTr: "Uzmanlar görür mü, yoksa sadece bilir mi?",
          },
          {
            id: "c3",
            prompt: "Can a copy have a soul?",
            promptTr: "Bir kopyanın ruhu olabilir mi?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Not one brushstroke has altered",
          speakWhenDoneTr: "Tek bir fırça darbesi bile değişmedi.",
          words: [
            { answer: "not", letters: ["n", "t", "o"] },
            { answer: "one", letters: ["n", "o", "e"] },
            {
              answer: "brushstroke",
              letters: ["r", "r", "o", "e", "h", "u", "k", "b", "t", "s", "s"],
            },
            { answer: "has", letters: ["a", "h", "s"] },
            { answer: "altered", letters: ["r", "l", "e", "t", "a", "e", "d"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "We resent being moved without permission",
          speakWhenDoneTr: "İznimiz olmadan duygulandırılmaya kızarız.",
          words: [
            { answer: "we", letters: ["e", "w"] },
            { answer: "resent", letters: ["e", "t", "e", "s", "r", "n"] },
            { answer: "being", letters: ["b", "i", "e", "n", "g"] },
            { answer: "moved", letters: ["o", "d", "e", "v", "m"] },
            { answer: "without", letters: ["w", "t", "h", "o", "t", "i", "u"] },
            {
              answer: "permission",
              letters: ["i", "r", "e", "i", "p", "s", "n", "m", "s", "o"],
            },
          ],
        },
      ],
    },
  },
  {
    id: "c2-speaking-what-an-hour-is-worth",
    level: "C2",
    title: "Bir Saatin Değeri",
    titleEn: "What an Hour Is Worth",
    summaryTr: "Verimlilik takıntısını sorgulayan felsefi bir sohbet.",
    glossary: {
      contrary: "(on the contrary) tam tersine",
      interest: "faiz",
      ledger: "hesap defteri",
      scandalous: "skandal niteliğinde",
      seldom: "nadiren",
      timesheet: "çalışma çizelgesi",
    },
    model: {
      contactName: "Philosopher Ambrose",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "08:39",
          text: "You speak of saving time as though it earned interest somewhere.",
          textTr:
            "Zaman biriktirmekten, sanki bir yerde faiz kazanıyormuş gibi söz ediyorsun.",
        },
        {
          id: "m2",
          sender: "me",
          time: "08:41",
          text: "Point taken, but surely an hour wasted differs from an hour well spent.",
          textTr:
            "Anladım ama boşa giden bir saat, iyi geçirilmiş bir saatten elbette farklıdır.",
        },
        {
          id: "m3",
          sender: "them",
          time: "08:42",
          text: "By whose ledger? Your happiest afternoons would look scandalous on a timesheet.",
          textTr:
            "Kimin defterine göre? En mutlu öğleden sonraların bir çalışma çizelgesinde skandal gibi dururdu.",
        },
        {
          id: "m4",
          sender: "me",
          time: "08:43",
          text: "Granted, though philosophers seldom have trains to catch.",
          textTr:
            "Haklısın, gerçi filozofların yetişmesi gereken treni nadiren olur.",
        },
        {
          id: "m5",
          sender: "them",
          time: "08:44",
          text: "On the contrary. We miss them all the time, and see more of the platform.",
          textTr: "Tam tersine. Sürekli kaçırırız ve peronu daha çok görürüz.",
        },
        {
          id: "m6",
          sender: "me",
          time: "08:45",
          text: "I shall try that excuse on my employer and report back.",
          textTr: "Bu bahaneyi işverenimde deneyip sonucu bildireceğim.",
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
            prompt: "What is the best hour you ever wasted?",
            promptTr: "Boşa harcadığın en güzel saat hangisiydi?",
          },
          {
            id: "p2",
            prompt: "Has efficiency made us happier?",
            promptTr: "Verimlilik bizi daha mutlu etti mi?",
          },
          {
            id: "p3",
            prompt: "Why does time speed up as we age?",
            promptTr: "Yaşlandıkça zaman neden hızlanır?",
          },
          {
            id: "p4",
            prompt: "What would you do with one extra hour a day?",
            promptTr: "Günde bir saat fazlan olsa ne yapardın?",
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
            prompt: "Defend idleness to a workaholic.",
            promptTr: "Aylaklığı bir işkoliğe karşı savun.",
          },
          {
            id: "b2",
            prompt: "Sell a day without clocks.",
            promptTr: "Saatsiz geçen bir günü pazarla.",
          },
          {
            id: "b3",
            prompt: "Answer a philosophical question with a story.",
            promptTr: "Felsefi bir soruyu bir hikâyeyle yanıtla.",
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
            prompt: "Is time really money?",
            promptTr: "Vakit gerçekten nakit midir?",
          },
          {
            id: "c2",
            prompt: "Is punctuality a moral virtue?",
            promptTr: "Dakiklik ahlaki bir erdem midir?",
          },
          {
            id: "c3",
            prompt: "Do we own our time?",
            promptTr: "Zamanımızın sahibi biz miyiz?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Your happiest hours would look scandalous on paper",
          speakWhenDoneTr:
            "En mutlu saatlerin kâğıt üzerinde skandal gibi dururdu.",
          words: [
            { answer: "your", letters: ["r", "u", "y", "o"] },
            {
              answer: "happiest",
              letters: ["p", "e", "h", "i", "s", "t", "p", "a"],
            },
            { answer: "hours", letters: ["r", "h", "s", "u", "o"] },
            { answer: "would", letters: ["o", "w", "d", "l", "u"] },
            { answer: "look", letters: ["l", "k", "o", "o"] },
            {
              answer: "scandalous",
              letters: ["a", "u", "n", "l", "a", "c", "s", "d", "s", "o"],
            },
            { answer: "on", letters: ["n", "o"] },
            { answer: "paper", letters: ["e", "r", "a", "p", "p"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Time does not earn interest",
          speakWhenDoneTr: "Zaman faiz kazanmaz.",
          words: [
            { answer: "time", letters: ["t", "i", "e", "m"] },
            { answer: "does", letters: ["o", "d", "e", "s"] },
            { answer: "not", letters: ["n", "t", "o"] },
            { answer: "earn", letters: ["r", "a", "e", "n"] },
            {
              answer: "interest",
              letters: ["e", "s", "n", "t", "r", "t", "e", "i"],
            },
          ],
        },
      ],
    },
  },
  {
    id: "c2-speaking-writing-the-dead",
    level: "C2",
    title: "Ölüleri Yazmak",
    titleEn: "Writing the Dead",
    summaryTr: "Ölmüş birinin sırlarını yazmanın etiği üzerine tartışma.",
    glossary: {
      betrayed: "ihanet etti",
      candour: "açık sözlülük",
      concealment: "gizleme",
      cruelty: "zalimlik",
      discretion: "ağzı sıkılık, incelik",
      explicit: "çok açık",
      falsify: "tahrif etmek",
      hardening: "katılaşma",
      spoil: "bozulmak",
    },
    model: {
      contactName: "Biographer Quentin",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "18:06",
          text: "The letters are explicit. He betrayed his closest friend for a professorship.",
          textTr:
            "Mektuplar çok açık. Bir profesörlük için en yakın dostuna ihanet etmiş.",
        },
        {
          id: "m2",
          sender: "me",
          time: "18:08",
          text: "And his daughter, who is ninety, still lays flowers for that hero.",
          textTr:
            "Doksan yaşındaki kızı ise hâlâ o kahraman için çiçek bırakıyor.",
        },
        {
          id: "m3",
          sender: "them",
          time: "18:10",
          text: "Are you asking me to falsify the record?",
          textTr: "Benden kayıtları çarpıtmamı mı istiyorsun?",
        },
        {
          id: "m4",
          sender: "me",
          time: "18:12",
          text: "I'm asking whether the truth would spoil if you let it stand for a year or two.",
          textTr:
            "Bir iki yıl bekletirsen gerçeğin bozulup bozulmayacağını soruyorum.",
        },
        {
          id: "m5",
          sender: "them",
          time: "18:13",
          text: "Discretion has a way of hardening into concealment.",
          textTr: "Nezaketle susmak, zamanla gizlemeye dönüşme eğilimindedir.",
        },
        {
          id: "m6",
          sender: "me",
          time: "18:15",
          text: "So does candour into cruelty. At least tell her before you tell the world.",
          textTr:
            "Açık sözlülük de zalimliğe. En azından dünyaya söylemeden önce ona söyle.",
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
            prompt: "Do the dead have a right to privacy?",
            promptTr: "Ölülerin mahremiyet hakkı var mı?",
          },
          {
            id: "p2",
            prompt: "How should we judge flawed heroes?",
            promptTr: "Kusurlu kahramanları nasıl yargılamalıyız?",
          },
          {
            id: "p3",
            prompt: "Who should write your biography, and why?",
            promptTr: "Biyografini kim yazmalı ve neden?",
          },
          {
            id: "p4",
            prompt: "When does candour become cruelty?",
            promptTr: "Açık sözlülük ne zaman zalimliğe dönüşür?",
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
            prompt: "Tell a relative an unwelcome family truth.",
            promptTr: "Bir akrabana hoşa gitmeyecek bir aile gerçeğini söyle.",
          },
          {
            id: "b2",
            prompt: "Persuade a publisher to delay a book.",
            promptTr: "Bir yayıncıyı kitabı ertelemeye ikna et.",
          },
          {
            id: "b3",
            prompt: "Summarise your life in one honest paragraph.",
            promptTr: "Hayatını dürüst bir paragrafta özetle.",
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
            prompt: "Is every biography a betrayal?",
            promptTr: "Her biyografi bir ihanet midir?",
          },
          {
            id: "c2",
            prompt: "Can we separate the work from the person?",
            promptTr: "Eseri kişiden ayırabilir miyiz?",
          },
          {
            id: "c3",
            prompt: "Do secrets expire?",
            promptTr: "Sırların son kullanma tarihi var mı?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Tell her before you tell the world",
          speakWhenDoneTr: "Dünyaya söylemeden önce ona söyle.",
          words: [
            { answer: "tell", letters: ["l", "t", "l", "e"] },
            { answer: "her", letters: ["e", "r", "h"] },
            { answer: "before", letters: ["b", "e", "r", "o", "e", "f"] },
            { answer: "you", letters: ["u", "y", "o"] },
            { answer: "tell", letters: ["t", "l", "l", "e"] },
            { answer: "the", letters: ["e", "t", "h"] },
            { answer: "world", letters: ["w", "r", "d", "l", "o"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Candour can harden into cruelty",
          speakWhenDoneTr: "Açık sözlülük katılaşıp zalimliğe dönüşebilir.",
          words: [
            { answer: "candour", letters: ["u", "a", "r", "c", "o", "n", "d"] },
            { answer: "can", letters: ["c", "n", "a"] },
            { answer: "harden", letters: ["d", "n", "h", "r", "e", "a"] },
            { answer: "into", letters: ["o", "t", "n", "i"] },
            { answer: "cruelty", letters: ["e", "t", "r", "u", "y", "l", "c"] },
          ],
        },
      ],
    },
  },
  {
    id: "c2-speaking-what-the-cat-knows",
    level: "C2",
    title: "Kedinin Bildiği",
    titleEn: "What the Cat Knows",
    summaryTr: "Bir kedinin umursamazlığından çıkan şakacı bir felsefe.",
    glossary: {
      account: "(account for) açıklamak",
      candid: "açık sözlü",
      contemplating: "düşünceye dalmış",
      doctrine: "öğreti",
      emptiness: "boşluk",
      occasionally: "ara sıra",
      stoic: "stoacı",
      yelling: "bağırma",
    },
    model: {
      contactName: "Ömer",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "17:10",
          text: "Rocky has been contemplating that wall for forty minutes.",
          textTr: "Rocky kırk dakikadır o duvarı düşüncelere dalmış izliyor.",
        },
        {
          id: "m2",
          sender: "me",
          time: "17:11",
          text: "He's a stoic. He has made his peace with the wall.",
          textTr: "O bir stoacı. Duvarla barışmış.",
        },
        {
          id: "m3",
          sender: "them",
          time: "17:13",
          text: "Or he's forgotten why he sat down in the first place.",
          textTr: "Ya da en başta neden oturduğunu unuttu.",
        },
        {
          id: "m4",
          sender: "me",
          time: "17:14",
          text: "Most philosophies begin exactly there, if we're being candid.",
          textTr: "Açık konuşmak gerekirse çoğu felsefe tam da oradan başlar.",
        },
        {
          id: "m5",
          sender: "them",
          time: "17:15",
          text: "And how does this doctrine account for his yelling at four in the morning?",
          textTr:
            "Peki bu öğreti sabahın dördünde bağırmasını nasıl açıklıyor?",
        },
        {
          id: "m6",
          sender: "me",
          time: "17:16",
          text: "Even the wisest among us must occasionally question the emptiness of a bowl.",
          textTr:
            "En bilgemiz bile ara sıra bir kabın boşluğunu sorgulamak zorundadır.",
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
            prompt: "What could humans learn from animals?",
            promptTr: "İnsanlar hayvanlardan ne öğrenebilir?",
          },
          {
            id: "p2",
            prompt: "Do we read too much into animal behaviour?",
            promptTr: "Hayvan davranışlarına fazla mı anlam yüklüyoruz?",
          },
          {
            id: "p3",
            prompt: "Which philosophy best describes your life?",
            promptTr: "Hayatını en iyi hangi felsefe tanımlar?",
          },
          {
            id: "p4",
            prompt: "What does contentment look like?",
            promptTr: "Hâlinden memnun olmak neye benzer?",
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
            prompt: "Give a lecture on the philosophy of a cat.",
            promptTr: "Bir kedinin felsefesi üzerine ders ver.",
          },
          {
            id: "b2",
            prompt: "Interpret a trivial event as profoundly important.",
            promptTr: "Önemsiz bir olayı son derece önemliymiş gibi yorumla.",
          },
          {
            id: "b3",
            prompt: "Debate the meaning of life with a goldfish.",
            promptTr: "Bir japon balığıyla hayatın anlamını tartış.",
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
            prompt: "Do cats love us or tolerate us?",
            promptTr: "Kediler bizi sever mi, bize katlanır mı?",
          },
          {
            id: "c2",
            prompt: "Is ignorance bliss?",
            promptTr: "Cehalet mutluluk mudur?",
          },
          {
            id: "c3",
            prompt: "Can nonsense be wise?",
            promptTr: "Saçmalık bilgece olabilir mi?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "He has made his peace with the wall",
          speakWhenDoneTr: "Duvarla barışmış.",
          words: [
            { answer: "he", letters: ["e", "h"] },
            { answer: "has", letters: ["h", "s", "a"] },
            { answer: "made", letters: ["m", "d", "e", "a"] },
            { answer: "his", letters: ["i", "h", "s"] },
            { answer: "peace", letters: ["a", "c", "p", "e", "e"] },
            { answer: "with", letters: ["i", "t", "h", "w"] },
            { answer: "the", letters: ["h", "t", "e"] },
            { answer: "wall", letters: ["w", "l", "l", "a"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Even the wise must question an empty bowl",
          speakWhenDoneTr: "Bilgeler bile boş bir kabı sorgulamalıdır.",
          words: [
            { answer: "even", letters: ["v", "n", "e", "e"] },
            { answer: "the", letters: ["e", "t", "h"] },
            { answer: "wise", letters: ["e", "i", "s", "w"] },
            { answer: "must", letters: ["m", "s", "t", "u"] },
            {
              answer: "question",
              letters: ["i", "s", "o", "q", "e", "u", "n", "t"],
            },
            { answer: "an", letters: ["n", "a"] },
            { answer: "empty", letters: ["e", "y", "p", "t", "m"] },
            { answer: "bowl", letters: ["l", "o", "b", "w"] },
          ],
        },
      ],
    },
  },
  {
    id: "c2-speaking-the-ambassadors-blunder",
    level: "C2",
    title: "Büyükelçinin Gafı",
    titleEn: "The Ambassador's Blunder",
    summaryTr: "Protokol hatasını incelikle telafi etme.",
    glossary: {
      ceased: "sona erdi",
      chilled: "soğutmuş",
      delegation: "heyet",
      frame: "çerçevelemek",
      insult: "hakaret",
      mocking: "dalga geçme",
      pray: "dua etmek",
      toasted: "kadeh kaldırdı",
    },
    model: {
      contactName: "Attache Lionel",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "14:55",
          text: "His Excellency has just toasted a country that ceased to exist in 1991.",
          textTr:
            "Ekselansları az önce varlığı 1991'de sona ermiş bir ülkeye kadeh kaldırdı.",
        },
        {
          id: "m2",
          sender: "me",
          time: "14:56",
          text: "I noticed. The delegation's smiles could have chilled the champagne.",
          textTr: "Fark ettim. Heyetin gülümsemesi şampanyayı soğutabilirdi.",
        },
        {
          id: "m3",
          sender: "them",
          time: "14:57",
          text: "Do we issue a correction, or pray that nobody was listening?",
          textTr:
            "Bir düzeltme mi yayımlayalım, yoksa kimsenin dinlemediğine mi dua edelim?",
        },
        {
          id: "m4",
          sender: "me",
          time: "14:59",
          text: "Neither. A formal correction would only frame the insult and hang it on the wall.",
          textTr:
            "İkisi de değil. Resmî bir düzeltme hakareti çerçeveleyip duvara asmaktan başka işe yaramaz.",
        },
        {
          id: "m5",
          sender: "them",
          time: "15:00",
          text: "What do you propose, then?",
          textTr: "O hâlde ne öneriyorsun?",
        },
        {
          id: "m6",
          sender: "me",
          time: "15:01",
          text: "Have him open the next toast by mocking his own age and his old atlas.",
          textTr:
            "Bir sonraki kadehte kendi yaşıyla ve eski atlasıyla dalga geçerek söze başlasın.",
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
            prompt: "Describe a social blunder that still makes you wince.",
            promptTr: "Hâlâ yüzünü buruşturan bir sosyal gafı anlat.",
          },
          {
            id: "p2",
            prompt: "When is it wiser not to apologise?",
            promptTr: "Özür dilememek ne zaman daha akıllıcadır?",
          },
          {
            id: "p3",
            prompt: "How does humour repair embarrassment?",
            promptTr: "Mizah mahcubiyeti nasıl onarır?",
          },
          {
            id: "p4",
            prompt: "What role does etiquette play today?",
            promptTr: "Görgü kuralları bugün ne işe yarıyor?",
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
            prompt: "Rescue a dinner party from an awkward remark.",
            promptTr: "Bir akşam yemeğini tatsız bir sözden kurtar.",
          },
          {
            id: "b2",
            prompt: "Propose a toast that offends nobody.",
            promptTr: "Kimseyi gücendirmeyen bir kadeh konuşması yap.",
          },
          {
            id: "b3",
            prompt: "Laugh at yourself in front of an audience.",
            promptTr: "Bir topluluk önünde kendinle dalga geç.",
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
            prompt: "Is diplomacy polite dishonesty?",
            promptTr: "Diplomasi kibar bir sahtekârlık mıdır?",
          },
          {
            id: "c2",
            prompt: "Can silence be an insult?",
            promptTr: "Sessizlik hakaret olabilir mi?",
          },
          {
            id: "c3",
            prompt: "Do small errors reveal big truths?",
            promptTr: "Küçük hatalar büyük gerçekleri ele verir mi?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Have him mock his own old atlas",
          speakWhenDoneTr: "Kendi eski atlasıyla dalga geçsin.",
          words: [
            { answer: "have", letters: ["e", "a", "v", "h"] },
            { answer: "him", letters: ["m", "h", "i"] },
            { answer: "mock", letters: ["o", "k", "m", "c"] },
            { answer: "his", letters: ["s", "h", "i"] },
            { answer: "own", letters: ["n", "o", "w"] },
            { answer: "old", letters: ["o", "d", "l"] },
            { answer: "atlas", letters: ["l", "a", "a", "t", "s"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "A correction would only frame the insult",
          speakWhenDoneTr:
            "Bir düzeltme hakareti çerçevelemekten başka işe yaramaz.",
          words: [
            { answer: "a", letters: ["a"] },
            {
              answer: "correction",
              letters: ["c", "t", "r", "e", "o", "n", "o", "c", "i", "r"],
            },
            { answer: "would", letters: ["d", "u", "o", "w", "l"] },
            { answer: "only", letters: ["n", "o", "l", "y"] },
            { answer: "frame", letters: ["m", "f", "e", "r", "a"] },
            { answer: "the", letters: ["h", "t", "e"] },
            { answer: "insult", letters: ["n", "s", "u", "l", "t", "i"] },
          ],
        },
      ],
    },
  },
  {
    id: "c2-speaking-a-house-of-memory",
    level: "C2",
    title: "Belleğin Evi",
    titleEn: "A House of Memory",
    summaryTr: "Anıların güvenilirliği üzerine düşünsel bir söyleşi.",
    glossary: {
      conviction: "kesin inanç",
      distinctly: "net biçimde",
      mistaken: "yanılmış",
      recall: "hatırlamak",
      relentless: "durmak bilmeyen",
      restorer: "restoratör",
      tampered: "(tampered with) üzerinde oynadım",
      treasure: "çok değer vermek",
    },
    model: {
      contactName: "Neurologist Pascal",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "me",
          time: "10:58",
          text: "I distinctly remember the red coat she wore on the day she left.",
          textTr: "Gittiği gün giydiği kırmızı paltoyu çok net hatırlıyorum.",
        },
        {
          id: "m2",
          sender: "them",
          time: "10:59",
          text: "And your brother, with equal conviction, remembers it as grey.",
          textTr: "Kardeşin de aynı kesinlikle onu gri hatırlıyor.",
        },
        {
          id: "m3",
          sender: "me",
          time: "11:01",
          text: "One of us must be mistaken.",
          textTr: "Birimiz yanılıyor olmalı.",
        },
        {
          id: "m4",
          sender: "them",
          time: "11:03",
          text: "Quite possibly both. Each time you recall a scene, you repaint it slightly.",
          textTr:
            "Büyük olasılıkla ikiniz de. Bir sahneyi her hatırladığında onu biraz yeniden boyarsın.",
        },
        {
          id: "m5",
          sender: "me",
          time: "11:04",
          text: "So the memories I treasure most are the ones I've tampered with most?",
          textTr: "Yani en değer verdiğim anılar, en çok oynadıklarım mı?",
        },
        {
          id: "m6",
          sender: "them",
          time: "11:05",
          text: "I'm afraid so. Love is a relentless restorer.",
          textTr: "Korkarım öyle. Sevgi durmak bilmeyen bir restoratördür.",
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
            prompt: "Which of your memories might be false?",
            promptTr: "Anılarından hangisi yanlış olabilir?",
          },
          {
            id: "p2",
            prompt: "Would you edit a painful memory if you could?",
            promptTr: "Yapabilsen acı veren bir anıyı düzenler miydin?",
          },
          {
            id: "p3",
            prompt: "How do families disagree about the past?",
            promptTr: "Aileler geçmiş hakkında nasıl anlaşmazlığa düşer?",
          },
          {
            id: "p4",
            prompt: "Does a memory need to be accurate to be true?",
            promptTr: "Bir anının gerçek olması için doğru olması gerekir mi?",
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
            prompt: "Tell one event from two points of view.",
            promptTr: "Tek bir olayı iki bakış açısından anlat.",
          },
          {
            id: "b2",
            prompt: "Challenge a confident witness gently.",
            promptTr: "Kendinden emin bir tanığı nazikçe sorgula.",
          },
          {
            id: "b3",
            prompt: "Describe a room from your childhood in detail.",
            promptTr: "Çocukluğundan bir odayı ayrıntılarıyla anlat.",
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
            prompt: "Are you the sum of your memories?",
            promptTr: "Sen anılarının toplamı mısın?",
          },
          {
            id: "c2",
            prompt: "Is forgetting a gift?",
            promptTr: "Unutmak bir armağan mıdır?",
          },
          {
            id: "c3",
            prompt: "Do photographs replace memories?",
            promptTr: "Fotoğraflar anıların yerini alır mı?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Love is a relentless restorer",
          speakWhenDoneTr: "Sevgi durmak bilmeyen bir restoratördür.",
          words: [
            { answer: "love", letters: ["v", "e", "o", "l"] },
            { answer: "is", letters: ["s", "i"] },
            { answer: "a", letters: ["a"] },
            {
              answer: "relentless",
              letters: ["e", "s", "e", "t", "n", "l", "l", "r", "e", "s"],
            },
            {
              answer: "restorer",
              letters: ["t", "s", "e", "r", "o", "r", "r", "e"],
            },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "We repaint a scene each time we recall it",
          speakWhenDoneTr: "Bir sahneyi her hatırladığımızda yeniden boyarız.",
          words: [
            { answer: "we", letters: ["e", "w"] },
            { answer: "repaint", letters: ["p", "n", "i", "e", "a", "t", "r"] },
            { answer: "a", letters: ["a"] },
            { answer: "scene", letters: ["e", "s", "n", "c", "e"] },
            { answer: "each", letters: ["e", "h", "a", "c"] },
            { answer: "time", letters: ["i", "t", "m", "e"] },
            { answer: "we", letters: ["e", "w"] },
            { answer: "recall", letters: ["r", "l", "l", "a", "e", "c"] },
            { answer: "it", letters: ["t", "i"] },
          ],
        },
      ],
    },
  },
  {
    id: "c2-speaking-tearing-up-the-syllabus",
    level: "C2",
    title: "Müfredatı Yırtmak",
    titleEn: "Tearing Up the Syllabus",
    summaryTr: "Eğitimin amacı üzerine kurumsal bir çatışma.",
    glossary: {
      appeals: "itirazlar",
      criteria: "ölçütler",
      handed: "(handed in) teslim etti",
      indefensible: "savunulamaz",
      marks: "notlar",
      relish: "büyük keyif almak",
    },
    model: {
      contactName: "Dean Fairfax",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "17:00",
          text: "You awarded top marks to a student who handed in a single question.",
          textTr: "Tek bir soru teslim eden öğrenciye en yüksek notu verdiniz.",
        },
        {
          id: "m2",
          sender: "me",
          time: "17:01",
          text: "It was a better question than any answer I received that term.",
          textTr: "O dönem aldığım bütün cevaplardan daha iyi bir soruydu.",
        },
        {
          id: "m3",
          sender: "them",
          time: "17:02",
          text: "We have criteria, and they exist to protect you from precisely this conversation.",
          textTr:
            "Ölçütlerimiz var ve bunlar sizi tam da bu konuşmadan korumak için var.",
        },
        {
          id: "m4",
          sender: "me",
          time: "17:03",
          text: "They also protect students from ever surprising us.",
          textTr: "Öğrencileri de bizi şaşırtmaktan koruyorlar.",
        },
        {
          id: "m5",
          sender: "them",
          time: "17:04",
          text: "Charming, but indefensible at an appeals board.",
          textTr: "Hoş ama itiraz kurulunda savunulamaz.",
        },
        {
          id: "m6",
          sender: "me",
          time: "17:05",
          text: "Then let me defend it. I should relish the chance to read them her question.",
          textTr:
            "O hâlde bırakın savunayım. Onlara o soruyu okuma fırsatından büyük keyif alırım.",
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
            prompt: "What should education be for?",
            promptTr: "Eğitim ne için olmalı?",
          },
          {
            id: "p2",
            prompt: "Can originality be graded?",
            promptTr: "Özgünlük notlandırılabilir mi?",
          },
          {
            id: "p3",
            prompt: "Which question changed the way you think?",
            promptTr: "Hangi soru düşünme biçimini değiştirdi?",
          },
          {
            id: "p4",
            prompt: "Do rules protect or paralyse institutions?",
            promptTr: "Kurallar kurumları korur mu, felç mi eder?",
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
            prompt: "Defend a decision that breaks the rules.",
            promptTr: "Kuralları çiğneyen bir kararı savun.",
          },
          {
            id: "b2",
            prompt: "Speak for the system against a rebel.",
            promptTr: "Bir asiye karşı sistemi savun.",
          },
          {
            id: "b3",
            prompt: "Pose a question that cannot be answered in a minute.",
            promptTr: "Bir dakikada yanıtlanamayacak bir soru sor.",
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
            prompt: "Are grades a necessary evil?",
            promptTr: "Notlar gerekli bir kötülük müdür?",
          },
          {
            id: "c2",
            prompt: "Is fairness the enemy of brilliance?",
            promptTr: "Adalet parlaklığın düşmanı mıdır?",
          },
          {
            id: "c3",
            prompt: "Who taught you to doubt?",
            promptTr: "Sana şüphe etmeyi kim öğretti?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "It was better than any answer I received",
          speakWhenDoneTr: "Aldığım bütün cevaplardan daha iyiydi.",
          words: [
            { answer: "it", letters: ["t", "i"] },
            { answer: "was", letters: ["a", "w", "s"] },
            { answer: "better", letters: ["t", "r", "e", "t", "b", "e"] },
            { answer: "than", letters: ["n", "a", "t", "h"] },
            { answer: "any", letters: ["n", "y", "a"] },
            { answer: "answer", letters: ["e", "w", "n", "r", "s", "a"] },
            { answer: "i", letters: ["i"] },
            {
              answer: "received",
              letters: ["v", "e", "c", "r", "e", "d", "e", "i"],
            },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Rules protect students from surprising us",
          speakWhenDoneTr: "Kurallar öğrencileri bizi şaşırtmaktan korur.",
          words: [
            { answer: "rules", letters: ["s", "u", "e", "r", "l"] },
            { answer: "protect", letters: ["c", "e", "t", "t", "o", "r", "p"] },
            {
              answer: "students",
              letters: ["u", "n", "s", "t", "d", "s", "t", "e"],
            },
            { answer: "from", letters: ["r", "m", "f", "o"] },
            {
              answer: "surprising",
              letters: ["i", "g", "i", "s", "r", "n", "s", "r", "p", "u"],
            },
            { answer: "us", letters: ["s", "u"] },
          ],
        },
      ],
    },
  },
  {
    id: "c2-speaking-who-owns-the-wind",
    level: "C2",
    title: "Rüzgâr Kimin?",
    titleEn: "Who Owns the Wind?",
    summaryTr: "Doğanın mülkiyeti üzerine ustaca bir hukuk tartışması.",
    glossary: {
      breeze: "esinti",
      custom: "teamül",
      devotedly: "sadakatle",
      establish: "ortaya koymak, kanıtlamak",
      fenced: "(fenced off) çitle çevirdik",
      litigated: "dava konusu olmuş",
      mill: "değirmen",
      possessed: "sahipti",
      precedent: "emsal",
      turbines: "türbinler",
    },
    model: {
      contactName: "Barrister Alistair",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "13:39",
          text: "My client claims that the turbines are stealing the wind from his mill.",
          textTr:
            "Müvekkilim türbinlerin değirmeninden rüzgâr çaldığını iddia ediyor.",
        },
        {
          id: "m2",
          sender: "me",
          time: "13:41",
          text: "To steal a thing, one must first establish that somebody possessed it.",
          textTr:
            "Bir şeyi çalmak için önce birinin ona sahip olduğunu kanıtlamak gerekir.",
        },
        {
          id: "m3",
          sender: "them",
          time: "13:43",
          text: "His family has relied on that breeze since 1740. Surely custom counts for something.",
          textTr:
            "Ailesi 1740'tan beri o esintiye bel bağlıyor. Teamülün elbette bir değeri var.",
        },
        {
          id: "m4",
          sender: "me",
          time: "13:45",
          text: "By that reasoning, my grandmother owns the sunset. She has watched it devotedly.",
          textTr:
            "Bu mantıkla gün batımı büyükannemin malı. Onu sadakatle izlemiştir.",
        },
        {
          id: "m5",
          sender: "them",
          time: "13:47",
          text: "Mock if you like, but light and views have been litigated successfully before.",
          textTr:
            "İstediğin kadar alay et ama ışık ve manzara daha önce başarıyla dava konusu oldu.",
        },
        {
          id: "m6",
          sender: "me",
          time: "13:48",
          text: "True, and each time we fenced off another piece of the sky. Is that a precedent you relish?",
          textTr:
            "Doğru ve her seferinde gökyüzünden bir parçayı daha çitle çevirdik. Hoşuna giden emsal bu mu?",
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
            prompt: "Which things should never be owned?",
            promptTr: "Hangi şeylerin asla sahibi olmamalı?",
          },
          {
            id: "p2",
            prompt: "Should rivers have legal rights?",
            promptTr: "Nehirlerin yasal hakları olmalı mı?",
          },
          {
            id: "p3",
            prompt: "How far should tradition protect people?",
            promptTr: "Gelenek insanları ne ölçüde korumalı?",
          },
          {
            id: "p4",
            prompt: "What happens when law lags behind technology?",
            promptTr: "Hukuk teknolojinin gerisinde kalınca ne olur?",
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
            prompt: "Argue a case you do not believe in.",
            promptTr: "İnanmadığın bir davayı savun.",
          },
          {
            id: "b2",
            prompt: "Dismantle an argument with an absurd example.",
            promptTr: "Bir savı absürt bir örnekle çürüt.",
          },
          {
            id: "b3",
            prompt: "Settle a quarrel over something invisible.",
            promptTr: "Görünmez bir şey üzerine bir kavgayı çöz.",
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
            prompt: "Is property a kind of story?",
            promptTr: "Mülkiyet bir tür hikâye midir?",
          },
          {
            id: "c2",
            prompt: "Can the air be sold?",
            promptTr: "Hava satılabilir mi?",
          },
          {
            id: "c3",
            prompt: "Law or justice?",
            promptTr: "Hukuk mu, adalet mi?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "We fenced off another piece of the sky",
          speakWhenDoneTr: "Gökyüzünden bir parçayı daha çitle çevirdik.",
          words: [
            { answer: "we", letters: ["e", "w"] },
            { answer: "fenced", letters: ["n", "f", "d", "c", "e", "e"] },
            { answer: "off", letters: ["f", "f", "o"] },
            { answer: "another", letters: ["o", "h", "a", "r", "n", "e", "t"] },
            { answer: "piece", letters: ["i", "e", "p", "e", "c"] },
            { answer: "of", letters: ["f", "o"] },
            { answer: "the", letters: ["e", "h", "t"] },
            { answer: "sky", letters: ["y", "k", "s"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "My grandmother does not own the sunset",
          speakWhenDoneTr: "Gün batımı büyükannemin malı değildir.",
          words: [
            { answer: "my", letters: ["y", "m"] },
            {
              answer: "grandmother",
              letters: ["n", "r", "d", "t", "e", "h", "a", "m", "o", "r", "g"],
            },
            { answer: "does", letters: ["e", "d", "s", "o"] },
            { answer: "not", letters: ["o", "t", "n"] },
            { answer: "own", letters: ["o", "n", "w"] },
            { answer: "the", letters: ["h", "e", "t"] },
            { answer: "sunset", letters: ["t", "u", "s", "s", "n", "e"] },
          ],
        },
      ],
    },
  },
  {
    id: "c2-speaking-the-play-without-an-ending",
    level: "C2",
    title: "Sonu Olmayan Oyun",
    titleEn: "The Play Without an Ending",
    summaryTr: "Belirsiz bir finali savunma ve seyirciye güvenme.",
    glossary: {
      ambiguity: "belirsizlik",
      cheated: "aldatılmış",
      curtain: "perde",
      frankly: "açıkçası",
      misjudged: "yanlış değerlendirmiş",
      pause: "duraklama",
      value: "paranın karşılığı, değer",
    },
    model: {
      contactName: "Playwright Florian",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "09:33",
          text: "The producers want to know whether she forgives him. So, frankly, do I.",
          textTr:
            "Yapımcılar kadının onu affedip affetmediğini bilmek istiyor. Açıkçası ben de.",
        },
        {
          id: "m2",
          sender: "me",
          time: "09:35",
          text: "So does she. That's why the curtain comes down where it does.",
          textTr: "O da istiyor. Perdenin orada inmesinin nedeni bu.",
        },
        {
          id: "m3",
          sender: "them",
          time: "09:36",
          text: "Ambiguity is a luxury. People have paid for babysitters.",
          textTr:
            "Belirsizlik bir lükstür. İnsanlar çocuk bakıcısına para ödedi.",
        },
        {
          id: "m4",
          sender: "me",
          time: "09:37",
          text: "Then give them something to argue about in the taxi. It's far better value.",
          textTr:
            "O zaman onlara takside tartışacakları bir şey ver. Paralarının karşılığını çok daha iyi alırlar.",
        },
        {
          id: "m5",
          sender: "them",
          time: "09:38",
          text: "And if they merely feel cheated?",
          textTr: "Ya yalnızca aldatılmış hissederlerse?",
        },
        {
          id: "m6",
          sender: "me",
          time: "09:40",
          text: "Then I've misjudged the pause, and I'll rewrite the pause, not the ending.",
          textTr:
            "O zaman duraklamayı yanlış ayarlamışım demektir ve sonu değil, duraklamayı yeniden yazarım.",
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
            prompt: "Do you enjoy stories without clear endings?",
            promptTr: "Net bir sonu olmayan hikâyeleri sever misin?",
          },
          {
            id: "p2",
            prompt: "Should artists please their audience?",
            promptTr: "Sanatçılar seyirciyi memnun etmeli mi?",
          },
          {
            id: "p3",
            prompt: "Which ending do you wish you could change?",
            promptTr: "Hangi sonu değiştirebilmek isterdin?",
          },
          {
            id: "p4",
            prompt: "When has uncertainty been good for you?",
            promptTr: "Belirsizlik ne zaman senin için iyi oldu?",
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
            prompt: "Refuse to explain your own work.",
            promptTr: "Kendi eserini açıklamayı reddet.",
          },
          {
            id: "b2",
            prompt: "Pitch a risky play to cautious producers.",
            promptTr: "Riskli bir oyunu temkinli yapımcılara sun.",
          },
          {
            id: "b3",
            prompt: "Improvise two endings for one story.",
            promptTr: "Bir hikâyeye doğaçlama iki son bul.",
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
            prompt: "Does life have neat endings?",
            promptTr: "Hayatın derli toplu sonları olur mu?",
          },
          {
            id: "c2",
            prompt: "Is mystery a kind of respect?",
            promptTr: "Gizem bir tür saygı mıdır?",
          },
          {
            id: "c3",
            prompt: "Can a pause speak?",
            promptTr: "Bir duraklama konuşabilir mi?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Give them something to argue about",
          speakWhenDoneTr: "Onlara tartışacakları bir şey ver.",
          words: [
            { answer: "give", letters: ["e", "g", "i", "v"] },
            { answer: "them", letters: ["t", "m", "h", "e"] },
            {
              answer: "something",
              letters: ["m", "g", "e", "i", "h", "t", "o", "s", "n"],
            },
            { answer: "to", letters: ["o", "t"] },
            { answer: "argue", letters: ["a", "r", "u", "e", "g"] },
            { answer: "about", letters: ["t", "o", "a", "u", "b"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Ambiguity is a luxury",
          speakWhenDoneTr: "Belirsizlik bir lükstür.",
          words: [
            {
              answer: "ambiguity",
              letters: ["b", "g", "y", "i", "m", "t", "u", "i", "a"],
            },
            { answer: "is", letters: ["s", "i"] },
            { answer: "a", letters: ["a"] },
            { answer: "luxury", letters: ["u", "r", "x", "l", "u", "y"] },
          ],
        },
      ],
    },
  },
  {
    id: "c2-speaking-the-cost-of-certainty",
    level: "C2",
    title: "Kesinliğin Bedeli",
    titleEn: "The Cost of Certainty",
    summaryTr: "Sorumluluk ve itiraf üzerine ağırbaşlı bir konuşma.",
    glossary: {
      arithmetic: "hesap",
      fold: "katlanmak, çökmek",
      gale: "sert rüzgâr, fırtına",
      medals: "madalyalar",
      reinforce: "güçlendirmek",
      retired: "emekli olmuş",
    },
    model: {
      contactName: "Engineer Torvald",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "15:22",
          text: "The bridge has stood for thirty years. My arithmetic, it turns out, hadn't.",
          textTr: "Köprü otuz yıldır ayakta. Meğer benim hesabım değilmiş.",
        },
        {
          id: "m2",
          sender: "me",
          time: "15:23",
          text: "You're telling me it was never safe?",
          textTr: "Bana hiçbir zaman güvenli olmadığını mı söylüyorsun?",
        },
        {
          id: "m3",
          sender: "them",
          time: "15:25",
          text: "In an ordinary gale, perfectly. In the storm of a century, it would fold.",
          textTr:
            "Sıradan bir fırtınada gayet güvenli. Yüzyılın fırtınasında ise katlanır.",
        },
        {
          id: "m4",
          sender: "me",
          time: "15:26",
          text: "You could have retired with your medals and said nothing.",
          textTr: "Madalyalarınla emekli olup hiçbir şey söylemeyebilirdin.",
        },
        {
          id: "m5",
          sender: "them",
          time: "15:27",
          text: "I tried. The wind got into my sleep.",
          textTr: "Denedim. Rüzgâr uykuma girdi.",
        },
        {
          id: "m6",
          sender: "me",
          time: "15:29",
          text: "Then we reinforce it by autumn, and your name goes on the repair as well.",
          textTr:
            "O hâlde sonbahara kadar güçlendiririz ve onarımda da senin adın yazar.",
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
            prompt: "What would you confess if it cost you your reputation?",
            promptTr: "İtibarına mal olsa neyi itiraf ederdin?",
          },
          {
            id: "p2",
            prompt: "How do we live with our mistakes?",
            promptTr: "Hatalarımızla nasıl yaşarız?",
          },
          {
            id: "p3",
            prompt: "Should an old error be forgiven?",
            promptTr: "Eski bir hata affedilmeli mi?",
          },
          {
            id: "p4",
            prompt: "What does professional honour mean today?",
            promptTr: "Mesleki onur bugün ne ifade ediyor?",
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
            prompt: "Confess an old mistake to those it affects.",
            promptTr: "Eski bir hatanı etkilediği insanlara itiraf et.",
          },
          {
            id: "b2",
            prompt: "Respond to a confession without condemning.",
            promptTr: "Bir itirafa kınamadan karşılık ver.",
          },
          {
            id: "b3",
            prompt: "Warn the public without causing panic.",
            promptTr: "Paniğe yol açmadan halkı uyar.",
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
            prompt: "Is conscience a gift or a curse?",
            promptTr: "Vicdan bir armağan mı, lanet mi?",
          },
          {
            id: "c2",
            prompt: "How safe is safe enough?",
            promptTr: "Ne kadar güvenli yeterince güvenlidir?",
          },
          {
            id: "c3",
            prompt: "Do medals lie?",
            promptTr: "Madalyalar yalan söyler mi?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "The wind got into my sleep",
          speakWhenDoneTr: "Rüzgâr uykuma girdi.",
          words: [
            { answer: "the", letters: ["t", "e", "h"] },
            { answer: "wind", letters: ["i", "w", "d", "n"] },
            { answer: "got", letters: ["t", "o", "g"] },
            { answer: "into", letters: ["t", "i", "n", "o"] },
            { answer: "my", letters: ["y", "m"] },
            { answer: "sleep", letters: ["l", "s", "p", "e", "e"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Your name goes on the repair as well",
          speakWhenDoneTr: "Onarımda da senin adın yazar.",
          words: [
            { answer: "your", letters: ["u", "o", "r", "y"] },
            { answer: "name", letters: ["e", "a", "n", "m"] },
            { answer: "goes", letters: ["e", "o", "s", "g"] },
            { answer: "on", letters: ["n", "o"] },
            { answer: "the", letters: ["h", "t", "e"] },
            { answer: "repair", letters: ["r", "p", "i", "e", "r", "a"] },
            { answer: "as", letters: ["s", "a"] },
            { answer: "well", letters: ["e", "l", "w", "l"] },
          ],
        },
      ],
    },
  },
  {
    id: "c2-speaking-the-accent-i-buried",
    level: "C2",
    title: "Gömdüğüm Aksan",
    titleEn: "The Accent I Buried",
    summaryTr: "Aksan, sınıf ve kimlik üzerine kişisel bir sohbet.",
    glossary: {
      dig: "(dig up) kazıp çıkarmak",
      immaculate: "kusursuz",
      raised: "büyütülmüş",
      scrubbed: "kazıyıp temizledim",
      vowels: "ünlü harfler",
    },
    model: {
      contactName: "Dialect Coach Rufus",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "13:59",
          text: "Your vowels are immaculate. One would never guess where you were raised.",
          textTr:
            "Ünlü harflerin kusursuz. Nerede büyüdüğün asla tahmin edilemez.",
        },
        {
          id: "m2",
          sender: "me",
          time: "14:00",
          text: "That was the idea. I scrubbed my village out of my mouth at eighteen.",
          textTr: "Amaç da buydu. On sekizimde köyümü ağzımdan kazıyıp attım.",
        },
        {
          id: "m3",
          sender: "them",
          time: "14:02",
          text: "And what did it buy you, all that scrubbing?",
          textTr: "Peki o kadar kazımak sana ne kazandırdı?",
        },
        {
          id: "m4",
          sender: "me",
          time: "14:03",
          text: "Interviews, invitations, and a mother who said I sounded like the bank.",
          textTr:
            "İş görüşmeleri, davetler ve banka gibi konuştuğumu söyleyen bir anne.",
        },
        {
          id: "m5",
          sender: "them",
          time: "14:04",
          text: "This role requires you to dig it all up again, I'm afraid.",
          textTr:
            "Korkarım bu rol hepsini yeniden kazıp çıkarmanı gerektiriyor.",
        },
        {
          id: "m6",
          sender: "me",
          time: "14:06",
          text: "I know. I rang home last night to practise, and she cried before I finished hello.",
          textTr:
            "Biliyorum. Dün gece alıştırma için evi aradım ve daha merhaba demeden ağladı.",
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
            prompt: "What does your accent say about you?",
            promptTr: "Aksanın senin hakkında ne söylüyor?",
          },
          {
            id: "p2",
            prompt: "Have you ever hidden where you come from?",
            promptTr: "Nereli olduğunu hiç sakladın mı?",
          },
          {
            id: "p3",
            prompt: "Why are some accents admired and others mocked?",
            promptTr:
              "Neden bazı aksanlara hayranlık duyulur, bazılarıyla alay edilir?",
          },
          {
            id: "p4",
            prompt: "What do we lose when we try to fit in?",
            promptTr: "Uyum sağlamaya çalışırken ne kaybederiz?",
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
            prompt: "Imitate the way your family really speaks.",
            promptTr: "Ailenin gerçekte nasıl konuştuğunu taklit et.",
          },
          {
            id: "b2",
            prompt: "Defend a regional accent on the radio.",
            promptTr: "Radyoda yöresel bir aksanı savun.",
          },
          {
            id: "b3",
            prompt: "Speak to your younger self about belonging.",
            promptTr: "Genç hâlinle aidiyet hakkında konuş.",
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
            prompt: "Is there such a thing as a neutral accent?",
            promptTr: "Tarafsız aksan diye bir şey var mı?",
          },
          {
            id: "c2",
            prompt: "Can you go home again?",
            promptTr: "Eve yeniden dönülebilir mi?",
          },
          {
            id: "c3",
            prompt: "Is class audible?",
            promptTr: "Sosyal sınıf duyulur mu?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "She cried before I finished saying hello",
          speakWhenDoneTr: "Ben daha merhaba demeden ağladı.",
          words: [
            { answer: "she", letters: ["h", "e", "s"] },
            { answer: "cried", letters: ["r", "e", "c", "d", "i"] },
            { answer: "before", letters: ["f", "e", "e", "o", "r", "b"] },
            { answer: "i", letters: ["i"] },
            {
              answer: "finished",
              letters: ["f", "e", "i", "h", "i", "n", "s", "d"],
            },
            { answer: "saying", letters: ["g", "s", "n", "i", "y", "a"] },
            { answer: "hello", letters: ["e", "l", "l", "o", "h"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "I scrubbed my village out of my mouth",
          speakWhenDoneTr: "Köyümü ağzımdan kazıyıp attım.",
          words: [
            { answer: "i", letters: ["i"] },
            {
              answer: "scrubbed",
              letters: ["r", "e", "b", "b", "s", "u", "d", "c"],
            },
            { answer: "my", letters: ["y", "m"] },
            { answer: "village", letters: ["e", "l", "v", "a", "i", "l", "g"] },
            { answer: "out", letters: ["u", "t", "o"] },
            { answer: "of", letters: ["f", "o"] },
            { answer: "my", letters: ["y", "m"] },
            { answer: "mouth", letters: ["u", "t", "m", "o", "h"] },
          ],
        },
      ],
    },
  },
  {
    id: "c2-speaking-the-comfort-of-predictions",
    level: "C2",
    title: "Tahminlerin Tesellisi",
    titleEn: "The Comfort of Predictions",
    summaryTr: "Tahminlerin psikolojisi üzerine keskin bir sohbet.",
    glossary: {
      accuracy: "isabet, doğruluk",
      bleak: "karanlık, kasvetli",
      commissioned: "sipariş verdi",
      contrary: "(on the contrary) tam tersine",
      footnotes: "dipnotlar",
      margin: "(margin of error) hata payı",
      orderly: "düzenli",
    },
    model: {
      contactName: "Pollster Everett",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "13:45",
          text: "We were wrong by nine points, and they've commissioned us again.",
          textTr: "Dokuz puan yanıldık ve bize yine sipariş verdiler.",
        },
        {
          id: "m2",
          sender: "me",
          time: "13:46",
          text: "Naturally. Nobody buys a forecast for its accuracy.",
          textTr: "Elbette. Kimse bir tahmini isabeti için satın almaz.",
        },
        {
          id: "m3",
          sender: "them",
          time: "13:48",
          text: "That's a rather bleak view of my profession.",
          textTr: "Mesleğime dair epey karanlık bir bakış bu.",
        },
        {
          id: "m4",
          sender: "me",
          time: "13:49",
          text: "On the contrary, you provide a service. You let people worry in an orderly fashion.",
          textTr:
            "Tam tersine, bir hizmet sunuyorsun. İnsanların düzenli biçimde endişelenmesini sağlıyorsun.",
        },
        {
          id: "m5",
          sender: "them",
          time: "13:50",
          text: "And what would you have me sell instead?",
          textTr: "Peki bunun yerine ne satmamı isterdin?",
        },
        {
          id: "m6",
          sender: "me",
          time: "13:52",
          text: "The margin of error, in very large print, with everything else in the footnotes.",
          textTr:
            "Hata payını, çok büyük puntoyla, geri kalan her şeyi de dipnotlarda.",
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
            prompt: "Why do we crave predictions?",
            promptTr: "Tahminlere neden can atarız?",
          },
          {
            id: "p2",
            prompt: "Which confident prediction proved ridiculous?",
            promptTr: "Kendinden emin hangi tahmin gülünç çıktı?",
          },
          {
            id: "p3",
            prompt: "How do polls shape the outcomes they measure?",
            promptTr: "Anketler ölçtükleri sonuçları nasıl şekillendirir?",
          },
          {
            id: "p4",
            prompt: "How do you live with not knowing?",
            promptTr: "Bilmemekle nasıl yaşarsın?",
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
            prompt: "Announce a prediction with honest uncertainty.",
            promptTr: "Bir tahmini dürüst bir belirsizlikle duyur.",
          },
          {
            id: "b2",
            prompt: "Explain an embarrassing failure to a client.",
            promptTr: "Utanç verici bir başarısızlığı müşteriye açıkla.",
          },
          {
            id: "b3",
            prompt: "Interrogate a self-proclaimed expert.",
            promptTr: "Kendini uzman ilan eden birini sorgula.",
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
            prompt: "Is the future any of our business?",
            promptTr: "Gelecek bizi ilgilendirir mi?",
          },
          {
            id: "c2",
            prompt: "Are numbers more persuasive than stories?",
            promptTr: "Sayılar hikâyelerden daha mı ikna edicidir?",
          },
          {
            id: "c3",
            prompt: "Is worry useful?",
            promptTr: "Endişe yararlı mıdır?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Nobody buys a forecast for its accuracy",
          speakWhenDoneTr: "Kimse bir tahmini isabeti için satın almaz.",
          words: [
            { answer: "nobody", letters: ["b", "o", "d", "o", "y", "n"] },
            { answer: "buys", letters: ["y", "b", "s", "u"] },
            { answer: "a", letters: ["a"] },
            {
              answer: "forecast",
              letters: ["t", "a", "f", "s", "o", "c", "r", "e"],
            },
            { answer: "for", letters: ["o", "r", "f"] },
            { answer: "its", letters: ["s", "i", "t"] },
            {
              answer: "accuracy",
              letters: ["a", "y", "c", "a", "c", "r", "u", "c"],
            },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Print the margin of error in large letters",
          speakWhenDoneTr: "Hata payını büyük harflerle bas.",
          words: [
            { answer: "print", letters: ["i", "p", "n", "r", "t"] },
            { answer: "the", letters: ["e", "t", "h"] },
            { answer: "margin", letters: ["i", "a", "g", "m", "r", "n"] },
            { answer: "of", letters: ["f", "o"] },
            { answer: "error", letters: ["r", "r", "e", "o", "r"] },
            { answer: "in", letters: ["n", "i"] },
            { answer: "large", letters: ["r", "a", "l", "e", "g"] },
            { answer: "letters", letters: ["s", "e", "e", "t", "r", "t", "l"] },
          ],
        },
      ],
    },
  },
  {
    id: "c2-speaking-a-garden-is-an-argument",
    level: "C2",
    title: "Bahçe Bir Tartışmadır",
    titleEn: "A Garden Is an Argument",
    summaryTr: "Doğa ile denetim arasındaki gerilim üzerine benzetmeli sohbet.",
    glossary: {
      dishevelled: "dağınık",
      inhabited: "meskûn",
      maze: "labirent",
      nesting: "yuva yapan",
      occupied: "işgal edilmiş",
      statesmen: "devlet adamları",
      symmetry: "simetri",
      territory: "toprak",
      trimmed: "budanmış",
      wrens: "çalı kuşları",
    },
    model: {
      contactName: "Head Gardener Silas",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "17:32",
          text: "Your ministry wants the maze trimmed before the state visit.",
          textTr:
            "Bakanlığınız labirentin devlet ziyaretinden önce budanmasını istiyor.",
        },
        {
          id: "m2",
          sender: "me",
          time: "17:34",
          text: "Is that a problem? It looks somewhat dishevelled.",
          textTr: "Bu bir sorun mu? Biraz dağınık görünüyor.",
        },
        {
          id: "m3",
          sender: "them",
          time: "17:36",
          text: "There are wrens nesting in the west wall. It looks inhabited.",
          textTr:
            "Batı duvarında yuva yapmış çalı kuşları var. Dağınık değil, meskûn görünüyor.",
        },
        {
          id: "m4",
          sender: "me",
          time: "17:38",
          text: "The president expects symmetry, and I'm expected to deliver it.",
          textTr:
            "Cumhurbaşkanı simetri bekliyor, benden de bunu sağlamam bekleniyor.",
        },
        {
          id: "m5",
          sender: "them",
          time: "17:39",
          text: "Then tell him the wall is occupied. Statesmen understand occupied territory.",
          textTr:
            "O zaman ona duvarın işgal altında olduğunu söyleyin. Devlet adamları işgal edilmiş toprağı anlar.",
        },
        {
          id: "m6",
          sender: "me",
          time: "17:41",
          text: "I'll do better. I'll put the nest on the official tour.",
          textTr:
            "Daha iyisini yapacağım. Yuvayı resmî gezi programına koyacağım.",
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
            prompt: "Do you prefer order or wildness?",
            promptTr: "Düzeni mi, yabanıllığı mı tercih edersin?",
          },
          {
            id: "p2",
            prompt: "What does your workspace reveal about you?",
            promptTr: "Çalışma alanın senin hakkında neyi ele veriyor?",
          },
          {
            id: "p3",
            prompt: "When should a plan yield to circumstances?",
            promptTr: "Bir plan ne zaman koşullara boyun eğmeli?",
          },
          {
            id: "p4",
            prompt: "How do symbols shape politics?",
            promptTr: "Simgeler siyaseti nasıl şekillendirir?",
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
            prompt: "Turn an obstacle into an attraction.",
            promptTr: "Bir engeli ilgi odağına dönüştür.",
          },
          {
            id: "b2",
            prompt: "Refuse an order with charm.",
            promptTr: "Bir emri zarafetle reddet.",
          },
          {
            id: "b3",
            prompt: "Give a guided tour of an untidy place.",
            promptTr: "Dağınık bir yerde rehberli tur yap.",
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
            prompt: "Is a garden natural?",
            promptTr: "Bahçe doğal mıdır?",
          },
          {
            id: "c2",
            prompt: "Is perfection lifeless?",
            promptTr: "Kusursuzluk cansız mıdır?",
          },
          {
            id: "c3",
            prompt: "Who really runs a palace?",
            promptTr: "Bir sarayı gerçekte kim yönetir?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Put the nest on the official tour",
          speakWhenDoneTr: "Yuvayı resmî gezi programına koy.",
          words: [
            { answer: "put", letters: ["t", "u", "p"] },
            { answer: "the", letters: ["h", "t", "e"] },
            { answer: "nest", letters: ["t", "e", "s", "n"] },
            { answer: "on", letters: ["n", "o"] },
            { answer: "the", letters: ["e", "t", "h"] },
            {
              answer: "official",
              letters: ["f", "o", "i", "a", "f", "c", "i", "l"],
            },
            { answer: "tour", letters: ["u", "t", "r", "o"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "The west wall is occupied",
          speakWhenDoneTr: "Batı duvarı işgal altında.",
          words: [
            { answer: "the", letters: ["t", "e", "h"] },
            { answer: "west", letters: ["w", "e", "t", "s"] },
            { answer: "wall", letters: ["a", "l", "w", "l"] },
            { answer: "is", letters: ["s", "i"] },
            {
              answer: "occupied",
              letters: ["e", "u", "d", "c", "c", "p", "o", "i"],
            },
          ],
        },
      ],
    },
  },
  {
    id: "c2-speaking-the-burden-of-choice",
    level: "C2",
    title: "Seçimin Yükü",
    titleEn: "The Burden of Choice",
    summaryTr: "Özgürlük ve seçenek bolluğu paradoksu üzerine tartışma.",
    glossary: {
      abundance: "bolluk",
      acknowledged: "kabul edilmiş",
      compelled: "zorladı",
      definition: "(by definition) tanım gereği",
      deliberate: "uzun uzun düşünmek",
      invoice: "fatura",
      rejected: "reddettim",
    },
    model: {
      contactName: "Economist Leopold",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "13:07",
          text: "Give people more options and, by definition, you make them freer.",
          textTr:
            "İnsanlara daha çok seçenek verirseniz onları tanım gereği daha özgür kılarsınız.",
        },
        {
          id: "m2",
          sender: "me",
          time: "13:09",
          text: "I spent an hour choosing toothpaste yesterday. I have never felt less free.",
          textTr:
            "Dün diş macunu seçmek için bir saat harcadım. Kendimi hiç bu kadar az özgür hissetmemiştim.",
        },
        {
          id: "m3",
          sender: "them",
          time: "13:10",
          text: "Nobody compelled you to deliberate.",
          textTr: "Kimse sizi uzun uzun düşünmeye zorlamadı.",
        },
        {
          id: "m4",
          sender: "me",
          time: "13:12",
          text: "No, but every option I rejected followed me home as a small regret.",
          textTr:
            "Hayır ama reddettiğim her seçenek küçük bir pişmanlık olarak peşimden eve geldi.",
        },
        {
          id: "m5",
          sender: "them",
          time: "13:14",
          text: "So you'd have a committee choose your toothpaste for you?",
          textTr:
            "Yani diş macununuzu sizin için bir kurulun seçmesini mi isterdiniz?",
        },
        {
          id: "m6",
          sender: "me",
          time: "13:16",
          text: "Heavens, no. I'd merely like it acknowledged that abundance sends an invoice too.",
          textTr:
            "Aman, hayır. Yalnızca bolluğun da bir faturası olduğunun kabul edilmesini isterim.",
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
            prompt: "Do you agonise over small decisions?",
            promptTr: "Küçük kararlar üzerinde kendini yer misin?",
          },
          {
            id: "p2",
            prompt: "Is unlimited choice a kind of prison?",
            promptTr: "Sınırsız seçenek bir tür hapishane midir?",
          },
          {
            id: "p3",
            prompt: "Which choice would you gladly hand over?",
            promptTr: "Hangi seçimi seve seve devrederdin?",
          },
          {
            id: "p4",
            prompt: "How do you live with paths not taken?",
            promptTr: "Seçmediğin yollarla nasıl yaşarsın?",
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
            prompt: "Persuade an economist that less is more.",
            promptTr: "Bir ekonomisti azın çok olduğuna ikna et.",
          },
          {
            id: "b2",
            prompt: "Make a trivial decision sound tragic.",
            promptTr: "Önemsiz bir kararı trajik göster.",
          },
          {
            id: "b3",
            prompt: "Defend consumer freedom without reservation.",
            promptTr: "Tüketici özgürlüğünü çekincesizce savun.",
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
            prompt: "Is freedom the absence of limits?",
            promptTr: "Özgürlük sınırların yokluğu mudur?",
          },
          {
            id: "c2",
            prompt: "Do we choose, or are we nudged?",
            promptTr: "Biz mi seçeriz, yoksa yönlendirilir miyiz?",
          },
          {
            id: "c3",
            prompt: "Is regret useful?",
            promptTr: "Pişmanlık yararlı mıdır?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Abundance sends an invoice too",
          speakWhenDoneTr: "Bolluğun da bir faturası vardır.",
          words: [
            {
              answer: "abundance",
              letters: ["e", "n", "n", "d", "c", "b", "a", "a", "u"],
            },
            { answer: "sends", letters: ["e", "s", "s", "n", "d"] },
            { answer: "an", letters: ["n", "a"] },
            { answer: "invoice", letters: ["i", "v", "o", "n", "i", "e", "c"] },
            { answer: "too", letters: ["o", "o", "t"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "I have never felt less free",
          speakWhenDoneTr: "Kendimi hiç bu kadar az özgür hissetmemiştim.",
          words: [
            { answer: "i", letters: ["i"] },
            { answer: "have", letters: ["a", "e", "h", "v"] },
            { answer: "never", letters: ["v", "e", "e", "n", "r"] },
            { answer: "felt", letters: ["t", "e", "l", "f"] },
            { answer: "less", letters: ["s", "s", "l", "e"] },
            { answer: "free", letters: ["r", "e", "f", "e"] },
          ],
        },
      ],
    },
  },
  {
    id: "c2-speaking-bread-and-verbs",
    level: "C2",
    title: "Ekmek ve Fiiller",
    titleEn: "Bread and Verbs",
    summaryTr: "Sürgünde yazmak ve ana dil üzerine şiirsel bir söyleşi.",
    glossary: {
      censor: "sansürcü",
      draughty: "cereyanlı",
      intermediary: "aracı",
      obscurity: "bilinmezlik",
      shelter: "sığınak",
      thoroughly: "eksiksiz biçimde",
      wary: "sakınan, temkinli",
    },
    model: {
      contactName: "Exiled Poet Ilya",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "me",
          time: "16:31",
          text: "You've lived here for thirty years, yet you still write in a language few here can read.",
          textTr:
            "Otuz yıldır burada yaşıyorsunuz ama hâlâ burada pek az kişinin okuyabildiği bir dilde yazıyorsunuz.",
        },
        {
          id: "m2",
          sender: "them",
          time: "16:32",
          text: "One may change one's bread, my friend, but not one's verbs.",
          textTr:
            "İnsan ekmeğini değiştirebilir dostum ama fiillerini değiştiremez.",
        },
        {
          id: "m3",
          sender: "me",
          time: "16:33",
          text: "Don't you long to be understood without an intermediary?",
          textTr: "Aracı olmadan anlaşılmayı özlemiyor musunuz?",
        },
        {
          id: "m4",
          sender: "them",
          time: "16:35",
          text: "I was understood once, very thoroughly, by a censor. I've been wary of it since.",
          textTr:
            "Bir zamanlar bir sansürcü tarafından gayet eksiksiz anlaşıldım. O gün bugündür bundan sakınırım.",
        },
        {
          id: "m5",
          sender: "me",
          time: "16:37",
          text: "So obscurity became a shelter.",
          textTr: "Demek karanlıkta kalmak bir sığınak oldu.",
        },
        {
          id: "m6",
          sender: "them",
          time: "16:38",
          text: "A draughty one, but nobody has ever knocked at night.",
          textTr: "Cereyanlı bir sığınak ama gece kapıyı çalan hiç olmadı.",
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
            prompt: "Could you express your deepest self in another language?",
            promptTr:
              "En derin benliğini başka bir dilde ifade edebilir misin?",
          },
          {
            id: "p2",
            prompt: "What does exile take, and what does it give?",
            promptTr: "Sürgün neyi alır, neyi verir?",
          },
          {
            id: "p3",
            prompt: "Why have the powerful always feared poets?",
            promptTr: "Güçlüler neden hep şairlerden korkmuştur?",
          },
          {
            id: "p4",
            prompt: "Which word from your language could you never give up?",
            promptTr: "Dilindeki hangi sözcükten asla vazgeçemezsin?",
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
            prompt: "Recite a few lines you love and explain them.",
            promptTr: "Sevdiğin birkaç dizeyi oku ve açıkla.",
          },
          {
            id: "b2",
            prompt: "Interview someone who has lost a homeland.",
            promptTr: "Vatanını kaybetmiş biriyle söyleşi yap.",
          },
          {
            id: "b3",
            prompt: "Speak only in images for one minute.",
            promptTr: "Bir dakika boyunca yalnızca imgelerle konuş.",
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
            prompt: "Is language a homeland?",
            promptTr: "Dil bir vatan mıdır?",
          },
          {
            id: "c2",
            prompt: "Can censorship sharpen art?",
            promptTr: "Sansür sanatı keskinleştirebilir mi?",
          },
          {
            id: "c3",
            prompt: "Is being understood dangerous?",
            promptTr: "Anlaşılmak tehlikeli midir?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "One may change bread but not verbs",
          speakWhenDoneTr:
            "İnsan ekmeğini değiştirebilir ama fiillerini değiştiremez.",
          words: [
            { answer: "one", letters: ["o", "e", "n"] },
            { answer: "may", letters: ["y", "a", "m"] },
            { answer: "change", letters: ["c", "n", "a", "h", "g", "e"] },
            { answer: "bread", letters: ["a", "b", "d", "r", "e"] },
            { answer: "but", letters: ["t", "b", "u"] },
            { answer: "not", letters: ["o", "t", "n"] },
            { answer: "verbs", letters: ["s", "e", "v", "r", "b"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Obscurity became a shelter",
          speakWhenDoneTr: "Karanlıkta kalmak bir sığınak oldu.",
          words: [
            {
              answer: "obscurity",
              letters: ["c", "b", "y", "t", "o", "s", "r", "i", "u"],
            },
            { answer: "became", letters: ["m", "e", "b", "c", "a", "e"] },
            { answer: "a", letters: ["a"] },
            { answer: "shelter", letters: ["s", "r", "t", "l", "e", "h", "e"] },
          ],
        },
      ],
    },
  },
  {
    id: "c2-speaking-the-goal-that-never-was",
    level: "C2",
    title: "Sayılmayan Gol",
    titleEn: "The Goal That Never Was",
    summaryTr: "Hata, adalet ve teknoloji üzerine ironik bir sohbet.",
    glossary: {
      counted: "geçerliydi",
      erred: "hata yaptın",
      folklore: "folklor",
      litigious: "davaya düşkün",
      merely: "sadece",
      remarkable: "olağanüstü",
      suffer: "çekmek, yaşamak",
      undeniably: "inkâr edilemez biçimde",
    },
    model: {
      contactName: "Referee Magnus",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "15:36",
          text: "Eighty thousand people saw that ball cross the line. I alone did not.",
          textTr:
            "Seksen bin kişi o topun çizgiyi geçtiğini gördü. Bir tek ben görmedim.",
        },
        {
          id: "m2",
          sender: "me",
          time: "15:38",
          text: "And yours was the only opinion that counted. That must be a lonely arithmetic.",
          textTr:
            "Üstelik geçerli olan tek görüş seninkiydi. Yalnız bir hesap olmalı.",
        },
        {
          id: "m3",
          sender: "them",
          time: "15:40",
          text: "They've since brought in cameras so that no one need suffer it again.",
          textTr:
            "O günden sonra kimse bunu bir daha yaşamasın diye kameralar getirdiler.",
        },
        {
          id: "m4",
          sender: "me",
          time: "15:42",
          text: "Have they made the game fairer, or merely more litigious?",
          textTr: "Oyunu daha adil mi yaptılar, yoksa sadece daha davalık mı?",
        },
        {
          id: "m5",
          sender: "them",
          time: "15:43",
          text: "Fairer, undeniably. Though nobody sings about a camera's mistake.",
          textTr:
            "İnkâr edilemez biçimde daha adil. Gerçi kimse bir kameranın hatası için şarkı söylemez.",
        },
        {
          id: "m6",
          sender: "me",
          time: "15:45",
          text: "Then you've achieved something remarkable. You erred your way into folklore.",
          textTr:
            "O zaman olağanüstü bir şey başarmışsın. Hata yapa yapa folklora girmişsin.",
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
            prompt: "Is human error part of the beauty of sport?",
            promptTr: "İnsan hatası sporun güzelliğinin bir parçası mıdır?",
          },
          {
            id: "p2",
            prompt: "How does it feel to be publicly wrong?",
            promptTr: "Herkesin önünde yanılmak nasıl bir duygudur?",
          },
          {
            id: "p3",
            prompt: "Where should technology have the last word?",
            promptTr: "Son söz nerede teknolojinin olmalı?",
          },
          {
            id: "p4",
            prompt: "Which injustice do you still remember?",
            promptTr: "Hangi haksızlığı hâlâ hatırlıyorsun?",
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
            prompt: "Face a crowd after a terrible mistake.",
            promptTr:
              "Korkunç bir hatadan sonra bir kalabalığın karşısına çık.",
          },
          {
            id: "b2",
            prompt: "Argue against cameras in sport.",
            promptTr: "Sporda kameralara karşı çık.",
          },
          {
            id: "b3",
            prompt: "Turn a personal failure into a legend.",
            promptTr: "Kişisel bir başarısızlığı efsaneye dönüştür.",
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
            prompt: "Is perfect justice boring?",
            promptTr: "Kusursuz adalet sıkıcı mıdır?",
          },
          {
            id: "c2",
            prompt: "Do we need someone to blame?",
            promptTr: "Suçlayacak birine ihtiyaç duyar mıyız?",
          },
          {
            id: "c3",
            prompt: "Is fame for failure still fame?",
            promptTr: "Başarısızlıkla gelen ün yine de ün müdür?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Nobody sings about the mistake of a camera",
          speakWhenDoneTr: "Kimse bir kameranın hatası için şarkı söylemez.",
          words: [
            { answer: "nobody", letters: ["d", "o", "b", "n", "y", "o"] },
            { answer: "sings", letters: ["g", "n", "s", "s", "i"] },
            { answer: "about", letters: ["o", "t", "a", "u", "b"] },
            { answer: "the", letters: ["t", "e", "h"] },
            { answer: "mistake", letters: ["a", "s", "m", "k", "t", "e", "i"] },
            { answer: "of", letters: ["f", "o"] },
            { answer: "a", letters: ["a"] },
            { answer: "camera", letters: ["c", "a", "e", "a", "m", "r"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "I alone did not see the ball",
          speakWhenDoneTr: "Topu bir tek ben görmedim.",
          words: [
            { answer: "i", letters: ["i"] },
            { answer: "alone", letters: ["a", "e", "l", "n", "o"] },
            { answer: "did", letters: ["i", "d", "d"] },
            { answer: "not", letters: ["t", "n", "o"] },
            { answer: "see", letters: ["e", "e", "s"] },
            { answer: "the", letters: ["e", "h", "t"] },
            { answer: "ball", letters: ["a", "b", "l", "l"] },
          ],
        },
      ],
    },
  },
  {
    id: "c2-speaking-speaking-with-a-shadow",
    level: "C2",
    title: "Bir Gölgeyle Konuşmak",
    titleEn: "Speaking with a Shadow",
    summaryTr: "Ölen birinin dijital kopyası üzerine etik tartışma.",
    glossary: {
      hesitates: "duraksar",
      hesitation: "duraksama",
      preserved: "korumuş",
      ration: "kısıtlamak",
      relief: "rahatlama",
      unsettles: "huzursuz eder",
      widow: "dul kadın",
    },
    model: {
      contactName: "Developer Caspian",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "15:35",
          text: "We trained it on nine years of his messages. It even hesitates the way he did.",
          textTr:
            "Onu dokuz yıllık mesajlarıyla eğittik. Onun gibi duraksıyor bile.",
        },
        {
          id: "m2",
          sender: "me",
          time: "15:36",
          text: "That's what unsettles me. You've preserved the hesitation but not the reason for it.",
          textTr:
            "Beni huzursuz eden de bu. Duraksamayı korumuşsunuz ama nedenini değil.",
        },
        {
          id: "m3",
          sender: "them",
          time: "15:37",
          text: "His widow says it helps her sleep.",
          textTr: "Dul eşi uyumasına yardım ettiğini söylüyor.",
        },
        {
          id: "m4",
          sender: "me",
          time: "15:39",
          text: "So would never being told that he had died. Relief isn't the same as healing.",
          textTr:
            "Öldüğünün ona hiç söylenmemesi de yardım ederdi. Rahatlamak iyileşmekle aynı şey değildir.",
        },
        {
          id: "m5",
          sender: "them",
          time: "15:40",
          text: "Who are we to ration her comfort?",
          textTr: "Onun tesellisini kısıtlamak bize mi düşer?",
        },
        {
          id: "m6",
          sender: "me",
          time: "15:42",
          text: "No one. But build in a goodbye, so that the choice to end it remains hers.",
          textTr:
            "Kimseye düşmez. Ama içine bir veda yerleştirin ki bitirme kararı onda kalsın.",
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
            prompt: "Would you talk to a digital copy of someone you lost?",
            promptTr: "Kaybettiğin birinin dijital kopyasıyla konuşur muydun?",
          },
          {
            id: "p2",
            prompt: "How do rituals help us grieve?",
            promptTr: "Ritüeller yas tutmamıza nasıl yardım eder?",
          },
          {
            id: "p3",
            prompt: "What part of a person cannot be recorded?",
            promptTr: "Bir insanın hangi yanı kaydedilemez?",
          },
          {
            id: "p4",
            prompt: "Should our data die with us?",
            promptTr: "Verilerimiz bizimle birlikte ölmeli mi?",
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
            prompt: "Persuade a company to add an ending.",
            promptTr: "Bir şirketi ürüne bir son eklemeye ikna et.",
          },
          {
            id: "b2",
            prompt: "Leave a message for those who come after you.",
            promptTr: "Senden sonra gelecekler için bir mesaj bırak.",
          },
          {
            id: "b3",
            prompt: "Defend the invention to a sceptical priest.",
            promptTr: "Bu icadı şüpheci bir din adamına karşı savun.",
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
            prompt: "Is comfort always good?",
            promptTr: "Teselli her zaman iyi midir?",
          },
          {
            id: "c2",
            prompt: "Is grief a problem to be solved?",
            promptTr: "Yas çözülmesi gereken bir sorun mudur?",
          },
          {
            id: "c3",
            prompt: "Can a machine miss you?",
            promptTr: "Bir makine seni özleyebilir mi?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Relief is not the same as healing",
          speakWhenDoneTr: "Rahatlamak iyileşmekle aynı şey değildir.",
          words: [
            { answer: "relief", letters: ["l", "e", "i", "r", "f", "e"] },
            { answer: "is", letters: ["s", "i"] },
            { answer: "not", letters: ["o", "t", "n"] },
            { answer: "the", letters: ["t", "e", "h"] },
            { answer: "same", letters: ["s", "e", "m", "a"] },
            { answer: "as", letters: ["s", "a"] },
            { answer: "healing", letters: ["i", "n", "a", "h", "l", "g", "e"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "You preserved the hesitation but not the reason",
          speakWhenDoneTr: "Duraksamayı korudunuz ama nedenini değil.",
          words: [
            { answer: "you", letters: ["u", "o", "y"] },
            {
              answer: "preserved",
              letters: ["e", "r", "d", "s", "e", "e", "v", "r", "p"],
            },
            { answer: "the", letters: ["h", "t", "e"] },
            {
              answer: "hesitation",
              letters: ["a", "t", "n", "o", "e", "i", "h", "t", "i", "s"],
            },
            { answer: "but", letters: ["b", "t", "u"] },
            { answer: "not", letters: ["o", "t", "n"] },
            { answer: "the", letters: ["e", "h", "t"] },
            { answer: "reason", letters: ["r", "a", "e", "n", "o", "s"] },
          ],
        },
      ],
    },
  },
  {
    id: "c2-speaking-killing-your-darlings",
    level: "C2",
    title: "Sevdiğin Cümleyi Silmek",
    titleEn: "Killing Your Darlings",
    summaryTr: "Yazıda sadeleşme ve fedakârlık üzerine nükteli sohbet.",
    glossary: {
      alas: "ne yazık ki",
      decency: "nezaket, edep",
      exquisite: "enfes",
      laboured: "uğraştım",
      plumbing: "su tesisatı",
      posing: "poz veren",
      prose: "düzyazı",
      undisturbed: "rahatsız edilmeden",
    },
    model: {
      contactName: "Editor Thaddeus",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "12:57",
          text: "This paragraph is exquisite. It must go.",
          textTr: "Bu paragraf enfes. Çıkarılması gerek.",
        },
        {
          id: "m2",
          sender: "me",
          time: "12:58",
          text: "You might at least have the decency to insult it first.",
          textTr: "En azından önce onu aşağılama nezaketini gösterebilirdin.",
        },
        {
          id: "m3",
          sender: "them",
          time: "12:59",
          text: "It admires itself. The reader can feel it posing.",
          textTr: "Kendine hayran. Okur poz verdiğini hissedebiliyor.",
        },
        {
          id: "m4",
          sender: "me",
          time: "13:01",
          text: "I laboured over that sentence for eleven days.",
          textTr: "O cümle için on bir gün uğraştım.",
        },
        {
          id: "m5",
          sender: "them",
          time: "13:03",
          text: "It shows, alas. Prose, like plumbing, should not advertise the effort.",
          textTr:
            "Ne yazık ki belli oluyor. Düzyazı da tesisat gibi, emeğini ilan etmemeli.",
        },
        {
          id: "m6",
          sender: "me",
          time: "13:04",
          text: "Very well, but I'm keeping it in a drawer, where it may pose undisturbed.",
          textTr:
            "Pekâlâ, ama onu bir çekmecede saklayacağım, orada rahatsız edilmeden poz verebilir.",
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
            prompt: "What have you had to give up for the sake of the whole?",
            promptTr: "Bütün uğruna neden vazgeçmek zorunda kaldın?",
          },
          {
            id: "p2",
            prompt: "How do you know when something is finished?",
            promptTr: "Bir şeyin bittiğini nasıl anlarsın?",
          },
          {
            id: "p3",
            prompt: "Is effort visible in great work?",
            promptTr: "Büyük eserlerde emek görünür mü?",
          },
          {
            id: "p4",
            prompt: "Do you take criticism personally?",
            promptTr: "Eleştiriyi kişisel algılar mısın?",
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
            prompt: "Cut a story down to three sentences.",
            promptTr: "Bir hikâyeyi üç cümleye indir.",
          },
          {
            id: "b2",
            prompt: "Praise and reject something in one breath.",
            promptTr: "Bir şeyi tek nefeste hem öv hem reddet.",
          },
          {
            id: "b3",
            prompt: "Defend an ornate style of speaking.",
            promptTr: "Süslü bir konuşma tarzını savun.",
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
            prompt: "Is simplicity harder than complexity?",
            promptTr: "Sadelik karmaşıklıktan daha mı zordur?",
          },
          {
            id: "c2",
            prompt: "Can beauty get in the way?",
            promptTr: "Güzellik engel olabilir mi?",
          },
          {
            id: "c3",
            prompt: "What is in your drawer?",
            promptTr: "Senin çekmecende neler var?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "This paragraph is exquisite and it must go",
          speakWhenDoneTr: "Bu paragraf enfes ve çıkarılması gerek.",
          words: [
            { answer: "this", letters: ["i", "s", "t", "h"] },
            {
              answer: "paragraph",
              letters: ["a", "r", "p", "r", "h", "a", "a", "g", "p"],
            },
            { answer: "is", letters: ["s", "i"] },
            {
              answer: "exquisite",
              letters: ["x", "e", "t", "i", "i", "q", "u", "s", "e"],
            },
            { answer: "and", letters: ["n", "d", "a"] },
            { answer: "it", letters: ["t", "i"] },
            { answer: "must", letters: ["s", "u", "m", "t"] },
            { answer: "go", letters: ["o", "g"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Prose should not advertise the effort",
          speakWhenDoneTr: "Düzyazı, emeğini ilan etmemeli.",
          words: [
            { answer: "prose", letters: ["o", "p", "s", "e", "r"] },
            { answer: "should", letters: ["l", "d", "o", "h", "s", "u"] },
            { answer: "not", letters: ["n", "t", "o"] },
            {
              answer: "advertise",
              letters: ["r", "d", "i", "e", "a", "t", "e", "v", "s"],
            },
            { answer: "the", letters: ["e", "t", "h"] },
            { answer: "effort", letters: ["f", "t", "r", "f", "o", "e"] },
          ],
        },
      ],
    },
  },
  {
    id: "c2-speaking-whose-name-is-on-the-wing",
    level: "C2",
    title: "Binada Kimin Adı Yazacak?",
    titleEn: "Whose Name Is on the Wing?",
    summaryTr: "Bağış, itibar ve güç ilişkisi üzerine gergin bir görüşme.",
    glossary: {
      blank: "boş",
      downstream: "akıntının aşağısında",
      grateful: "minnettar",
      regardless: "ne olursa olsun",
      summons: "mahkeme celbi",
      terms: "şartlar",
      wing: "bina kanadı",
    },
    model: {
      contactName: "Philanthropist Rothwell",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "18:29",
          text: "I'm offering you a new wing, and you look as though I'd handed you a summons.",
          textTr:
            "Size yeni bir bina kanadı öneriyorum, sizse elinize mahkeme celbi tutuşturmuşum gibi bakıyorsunuz.",
        },
        {
          id: "m2",
          sender: "me",
          time: "18:30",
          text: "We're grateful. We're also aware of whose river your factories run beside.",
          textTr:
            "Minnettarız. Fabrikalarınızın kimin nehrinin yanında çalıştığının da farkındayız.",
        },
        {
          id: "m3",
          sender: "them",
          time: "18:31",
          text: "The money heals children regardless of where it has been.",
          textTr: "Para, nereden gelmiş olursa olsun çocukları iyileştirir.",
        },
        {
          id: "m4",
          sender: "me",
          time: "18:32",
          text: "It does, and some of them live downstream. You see our difficulty.",
          textTr:
            "Doğru ve bazıları o nehrin aşağısında yaşıyor. Zorluğumuzu anlıyorsunuz.",
        },
        {
          id: "m5",
          sender: "them",
          time: "18:34",
          text: "Name your terms, then.",
          textTr: "O hâlde şartlarınızı söyleyin.",
        },
        {
          id: "m6",
          sender: "me",
          time: "18:35",
          text: "Clean the water first, and leave the wall blank. We'll thank you out loud every day.",
          textTr:
            "Önce suyu temizleyin ve duvarı boş bırakın. Size her gün yüksek sesle teşekkür ederiz.",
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
            prompt: "Does the source of a donation matter?",
            promptTr: "Bir bağışın kaynağı önemli midir?",
          },
          {
            id: "p2",
            prompt: "Can generosity be a form of control?",
            promptTr: "Cömertlik bir denetim biçimi olabilir mi?",
          },
          {
            id: "p3",
            prompt: "Should donors remain anonymous?",
            promptTr: "Bağışçılar anonim mi kalmalı?",
          },
          {
            id: "p4",
            prompt: "What would you refuse even if you needed it?",
            promptTr: "İhtiyacın olsa bile neyi reddederdin?",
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
            prompt: "Accept a gift while setting conditions.",
            promptTr: "Şart koşarak bir armağanı kabul et.",
          },
          {
            id: "b2",
            prompt: "Confront a powerful person courteously.",
            promptTr: "Güçlü birinin karşısına nezaketle dikil.",
          },
          {
            id: "b3",
            prompt: "Defend a donor whose motives are mixed.",
            promptTr: "Niyeti karışık bir bağışçıyı savun.",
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
            prompt: "Can good deeds wash away bad ones?",
            promptTr: "İyi işler kötüleri silip götürür mü?",
          },
          {
            id: "c2",
            prompt: "Is pure generosity possible?",
            promptTr: "Saf cömertlik mümkün mü?",
          },
          {
            id: "c3",
            prompt: "Should the rich decide what is good?",
            promptTr: "Neyin iyi olduğuna zenginler mi karar vermeli?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Clean the water and leave the wall blank",
          speakWhenDoneTr: "Suyu temizle ve duvarı boş bırak.",
          words: [
            { answer: "clean", letters: ["a", "n", "c", "l", "e"] },
            { answer: "the", letters: ["e", "t", "h"] },
            { answer: "water", letters: ["w", "r", "t", "e", "a"] },
            { answer: "and", letters: ["d", "n", "a"] },
            { answer: "leave", letters: ["v", "a", "e", "e", "l"] },
            { answer: "the", letters: ["t", "e", "h"] },
            { answer: "wall", letters: ["w", "l", "a", "l"] },
            { answer: "blank", letters: ["n", "b", "l", "a", "k"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Some of the children live downstream",
          speakWhenDoneTr: "Çocukların bazıları nehrin aşağısında yaşıyor.",
          words: [
            { answer: "some", letters: ["e", "o", "m", "s"] },
            { answer: "of", letters: ["f", "o"] },
            { answer: "the", letters: ["e", "t", "h"] },
            {
              answer: "children",
              letters: ["c", "d", "i", "l", "h", "e", "r", "n"],
            },
            { answer: "live", letters: ["e", "l", "i", "v"] },
            {
              answer: "downstream",
              letters: ["d", "t", "e", "n", "m", "r", "s", "a", "w", "o"],
            },
          ],
        },
      ],
    },
  },
  {
    id: "c2-speaking-leave-it-in-the-ground",
    level: "C2",
    title: "Toprakta Bırak",
    titleEn: "Leave It in the Ground",
    summaryTr: "Keşfetmek ile korumak arasındaki tercihi tartışma.",
    glossary: {
      archaeologists: "arkeologlar",
      chamber: "oda",
      fade: "solmak",
      guard: "nöbet, koruma",
      millennia: "bin yıllar",
      scrupulous: "vicdanlı, titiz",
      sealed: "mühürlü",
      wonder: "harika",
    },
    model: {
      contactName: "Archaeologist Corin",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "13:33",
          text: "The chamber is sealed. We could be the first to breathe that air in three millennia.",
          textTr:
            "Oda mühürlü. O havayı üç bin yıldır soluyan ilk insanlar olabiliriz.",
        },
        {
          id: "m2",
          sender: "me",
          time: "13:34",
          text: "And the last, since whatever is painted on those walls would fade within a week.",
          textTr:
            "Ve son insanlar, çünkü o duvarlarda ne resmedilmişse bir haftada solar.",
        },
        {
          id: "m3",
          sender: "them",
          time: "13:35",
          text: "You'd have us walk away from the find of our careers?",
          textTr: "Kariyerimizin keşfini bırakıp gitmemizi mi istiyorsun?",
        },
        {
          id: "m4",
          sender: "me",
          time: "13:37",
          text: "I'd have us be the first archaeologists in history to be patient.",
          textTr:
            "Tarihin sabırlı davranan ilk arkeologları olmamızı istiyorum.",
        },
        {
          id: "m5",
          sender: "them",
          time: "13:38",
          text: "Someone less scrupulous will simply dig it up at night.",
          textTr: "Daha az vicdanlı biri gelip geceleyin kazıp çıkarır.",
        },
        {
          id: "m6",
          sender: "me",
          time: "13:39",
          text: "Then we publish the guard, not the location, and leave the wonder to our grandchildren.",
          textTr:
            "O zaman yeri değil, nöbeti duyururuz ve bu harikayı torunlarımıza bırakırız.",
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
            prompt: "Is curiosity ever selfish?",
            promptTr: "Merak hiç bencilce olabilir mi?",
          },
          {
            id: "p2",
            prompt: "What should be left undiscovered?",
            promptTr: "Ne keşfedilmeden bırakılmalı?",
          },
          {
            id: "p3",
            prompt: "What do we owe to future generations?",
            promptTr: "Gelecek kuşaklara ne borçluyuz?",
          },
          {
            id: "p4",
            prompt: "Describe a temptation you resisted.",
            promptTr: "Karşı koyduğun bir cazibeyi anlat.",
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
            prompt: "Convince ambitious colleagues to wait.",
            promptTr: "Hırslı meslektaşlarını beklemeye ikna et.",
          },
          {
            id: "b2",
            prompt: "Report a discovery that you will not open.",
            promptTr: "Açmayacağın bir keşfi duyur.",
          },
          {
            id: "b3",
            prompt: "Speak as an object buried for centuries.",
            promptTr: "Yüzyıllardır gömülü bir nesne olarak konuş.",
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
            prompt: "Do the dead belong to science?",
            promptTr: "Ölüler bilime mi aittir?",
          },
          {
            id: "c2",
            prompt: "Is patience underrated?",
            promptTr: "Sabrın değeri yeterince bilinmiyor mu?",
          },
          {
            id: "c3",
            prompt: "Is mystery worth protecting?",
            promptTr: "Gizem korunmaya değer mi?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Leave the wonder to our grandchildren",
          speakWhenDoneTr: "Bu harikayı torunlarımıza bırak.",
          words: [
            { answer: "leave", letters: ["a", "e", "l", "e", "v"] },
            { answer: "the", letters: ["e", "t", "h"] },
            { answer: "wonder", letters: ["w", "e", "n", "d", "r", "o"] },
            { answer: "to", letters: ["o", "t"] },
            { answer: "our", letters: ["r", "o", "u"] },
            {
              answer: "grandchildren",
              letters: [
                "i",
                "h",
                "d",
                "r",
                "e",
                "g",
                "l",
                "n",
                "d",
                "c",
                "n",
                "a",
                "r",
              ],
            },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "The paintings would fade within a week",
          speakWhenDoneTr: "Resimler bir hafta içinde solardı.",
          words: [
            { answer: "the", letters: ["e", "h", "t"] },
            {
              answer: "paintings",
              letters: ["n", "i", "t", "p", "a", "s", "n", "i", "g"],
            },
            { answer: "would", letters: ["w", "l", "u", "d", "o"] },
            { answer: "fade", letters: ["e", "d", "a", "f"] },
            { answer: "within", letters: ["t", "n", "h", "w", "i", "i"] },
            { answer: "a", letters: ["a"] },
            { answer: "week", letters: ["w", "e", "k", "e"] },
          ],
        },
      ],
    },
  },
  {
    id: "c2-speaking-an-honest-reference",
    level: "C2",
    title: "Dürüst Bir Referans",
    titleEn: "An Honest Reference",
    summaryTr: "Sıradan bir çalışan için dürüst referans yazmanın inceliği.",
    glossary: {
      adored: "çok sevilen",
      caretaker: "hademe",
      conscience: "vicdan",
      diligent: "çalışkan",
      fortunate: "şanslı",
      shrewd: "uyanık",
      strength: "(on the strength of) -e dayanarak",
      therein: "işte burada",
      unhurried: "telaşsız",
      wicked: "çok fena, muzip",
    },
    model: {
      contactName: "Headmaster Ainsley",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "me",
          time: "13:52",
          text: "He's asked me for a reference, and I can't in good conscience call him diligent.",
          textTr: "Benden referans istedi ve vicdanen ona çalışkan diyemem.",
        },
        {
          id: "m2",
          sender: "them",
          time: "13:54",
          text: "Say that you'd be fortunate to get him to work for you.",
          textTr:
            "Onu kendinize çalıştırabilirseniz şanslı sayılacağınızı yaz.",
        },
        {
          id: "m3",
          sender: "me",
          time: "13:55",
          text: "That's wicked. It can be read either way.",
          textTr: "Bu çok fena. İki türlü de okunabilir.",
        },
        {
          id: "m4",
          sender: "them",
          time: "13:57",
          text: "Therein lies its beauty. The kind will read kindness, and the shrewd will telephone.",
          textTr:
            "Güzelliği de burada. İyi niyetli iyilik görür, uyanık olan da telefon açar.",
        },
        {
          id: "m5",
          sender: "me",
          time: "13:58",
          text: "I'd sooner write that he's gentle, unhurried and adored by the caretaker's dog.",
          textTr:
            "Nazik, telaşsız ve hademenin köpeğinin gözdesi olduğunu yazmayı yeğlerim.",
        },
        {
          id: "m6",
          sender: "them",
          time: "14:00",
          text: "Heavens, that's accurate. I would hire him on the strength of the dog alone.",
          textTr:
            "Aman Tanrım, bu tam isabet. Sırf köpek için onu işe alırdım.",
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
            prompt: "How honest should a reference be?",
            promptTr: "Bir referans ne kadar dürüst olmalı?",
          },
          {
            id: "p2",
            prompt: "Describe someone's faults so that they sound charming.",
            promptTr: "Birinin kusurlarını sevimli gelecek biçimde anlat.",
          },
          {
            id: "p3",
            prompt: "What can be read between the lines?",
            promptTr: "Satır aralarında neler okunabilir?",
          },
          {
            id: "p4",
            prompt: "Which quality matters more than diligence?",
            promptTr: "Hangi özellik çalışkanlıktan daha önemlidir?",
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
            prompt: "Write aloud a reference for a difficult friend.",
            promptTr: "Zor bir arkadaşın için sesli olarak referans yaz.",
          },
          {
            id: "b2",
            prompt: "Say something critical that sounds like praise.",
            promptTr: "Övgü gibi duyulan eleştirel bir şey söyle.",
          },
          {
            id: "b3",
            prompt: "Refuse to recommend someone, tactfully.",
            promptTr: "Birini tavsiye etmeyi incelikle reddet.",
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
            prompt: "Is tact a kind of lie?",
            promptTr: "İncelik bir tür yalan mıdır?",
          },
          {
            id: "c2",
            prompt: "Do animals judge character well?",
            promptTr: "Hayvanlar karakteri iyi tartar mı?",
          },
          {
            id: "c3",
            prompt: "Is ordinary good enough?",
            promptTr: "Sıradan olmak yeterli midir?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "I would hire him because of the dog",
          speakWhenDoneTr: "Onu köpek yüzünden işe alırdım.",
          words: [
            { answer: "i", letters: ["i"] },
            { answer: "would", letters: ["l", "d", "w", "u", "o"] },
            { answer: "hire", letters: ["i", "r", "h", "e"] },
            { answer: "him", letters: ["i", "m", "h"] },
            { answer: "because", letters: ["s", "c", "b", "e", "e", "u", "a"] },
            { answer: "of", letters: ["f", "o"] },
            { answer: "the", letters: ["h", "t", "e"] },
            { answer: "dog", letters: ["g", "d", "o"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "The shrewd will read between the lines",
          speakWhenDoneTr: "Uyanık olanlar satır aralarını okur.",
          words: [
            { answer: "the", letters: ["e", "t", "h"] },
            { answer: "shrewd", letters: ["h", "r", "d", "s", "w", "e"] },
            { answer: "will", letters: ["i", "w", "l", "l"] },
            { answer: "read", letters: ["r", "d", "e", "a"] },
            { answer: "between", letters: ["e", "e", "b", "e", "t", "w", "n"] },
            { answer: "the", letters: ["t", "e", "h"] },
            { answer: "lines", letters: ["s", "l", "e", "i", "n"] },
          ],
        },
      ],
    },
  },
  {
    id: "c2-speaking-composing-with-traffic",
    level: "C2",
    title: "Trafikle Beste Yapmak",
    titleEn: "Composing with Traffic",
    summaryTr: "Gürültü ile müzik arasındaki çizgi üzerine yaratıcı sohbet.",
    glossary: {
      beeps: "bip sesi çıkarır",
      brass: "bakır üflemeliler",
      lorry: "kamyon",
      radiator: "radyatör",
      reversing: "geri giden",
      scored: "(müzik) yazdım",
      strings: "yaylılar",
      transcribed: "notaya döktüm",
      union: "sendika",
    },
    model: {
      contactName: "Composer Anselm",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "18:20",
          text: "I've scored the third movement for strings, brass and a reversing lorry.",
          textTr:
            "Üçüncü bölümü yaylılar, bakır üflemeliler ve geri giden bir kamyon için yazdım.",
        },
        {
          id: "m2",
          sender: "me",
          time: "18:22",
          text: "The orchestra's union will have opinions about the lorry.",
          textTr:
            "Orkestra sendikasının kamyon hakkında söyleyecekleri olacaktır.",
        },
        {
          id: "m3",
          sender: "them",
          time: "18:24",
          text: "It beeps in a perfect minor third. I merely transcribed what the street was already playing.",
          textTr:
            "Kusursuz bir minör üçlüyle ötüyor. Ben yalnızca sokağın zaten çaldığını notaya döktüm.",
        },
        {
          id: "m4",
          sender: "me",
          time: "18:26",
          text: "And if the audience hears nothing but a delivery?",
          textTr: "Ya seyirci bir teslimattan başka bir şey duymazsa?",
        },
        {
          id: "m5",
          sender: "them",
          time: "18:27",
          text: "Then they'll walk home and hear everything else. That's the real performance.",
          textTr:
            "O zaman eve yürürken geri kalan her şeyi duyarlar. Asıl konser odur.",
        },
        {
          id: "m6",
          sender: "me",
          time: "18:28",
          text: "I came to talk you out of it, and now I can't stop listening to your radiator.",
          textTr:
            "Seni vazgeçirmeye gelmiştim, şimdi de radyatörünü dinlemeden edemiyorum.",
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
            prompt: "Which everyday sound do you find beautiful?",
            promptTr: "Hangi gündelik sesi güzel buluyorsun?",
          },
          {
            id: "p2",
            prompt: "Where is the line between noise and music?",
            promptTr: "Gürültü ile müzik arasındaki çizgi nerede?",
          },
          {
            id: "p3",
            prompt: "How would you describe your city through sound?",
            promptTr: "Şehrini seslerle nasıl anlatırdın?",
          },
          {
            id: "p4",
            prompt: "Can art change the way we pay attention?",
            promptTr: "Sanat dikkat etme biçimimizi değiştirebilir mi?",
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
            prompt: "Describe your morning using only sounds.",
            promptTr: "Sabahını yalnızca seslerle anlat.",
          },
          {
            id: "b2",
            prompt: "Convince a sceptic to listen to silence.",
            promptTr: "Bir şüpheciyi sessizliği dinlemeye ikna et.",
          },
          {
            id: "b3",
            prompt: "Conduct an imaginary orchestra of kitchen tools.",
            promptTr: "Mutfak aletlerinden hayalî bir orkestra yönet.",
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
            prompt: "Is silence ever complete?",
            promptTr: "Sessizlik hiç tam olur mu?",
          },
          {
            id: "c2",
            prompt: "Does art need permission?",
            promptTr: "Sanatın izne ihtiyacı var mı?",
          },
          {
            id: "c3",
            prompt: "Can you unhear something?",
            promptTr: "Bir şeyi duymamış olabilir misin?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "I merely transcribed what the street was playing",
          speakWhenDoneTr: "Yalnızca sokağın çaldığını notaya döktüm.",
          words: [
            { answer: "i", letters: ["i"] },
            { answer: "merely", letters: ["e", "l", "y", "m", "e", "r"] },
            {
              answer: "transcribed",
              letters: ["i", "t", "r", "c", "b", "n", "e", "d", "a", "s", "r"],
            },
            { answer: "what", letters: ["t", "h", "a", "w"] },
            { answer: "the", letters: ["e", "h", "t"] },
            { answer: "street", letters: ["e", "e", "t", "s", "t", "r"] },
            { answer: "was", letters: ["a", "s", "w"] },
            { answer: "playing", letters: ["p", "a", "n", "l", "i", "y", "g"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Walk home and hear everything else",
          speakWhenDoneTr: "Eve yürü ve geri kalan her şeyi duy.",
          words: [
            { answer: "walk", letters: ["w", "a", "k", "l"] },
            { answer: "home", letters: ["h", "m", "e", "o"] },
            { answer: "and", letters: ["d", "n", "a"] },
            { answer: "hear", letters: ["a", "e", "r", "h"] },
            {
              answer: "everything",
              letters: ["t", "v", "r", "e", "g", "h", "i", "y", "e", "n"],
            },
            { answer: "else", letters: ["e", "e", "l", "s"] },
          ],
        },
      ],
    },
  },
  {
    id: "c2-speaking-the-photograph-i-didnt-take",
    level: "C2",
    title: "Çekmediğim Fotoğraf",
    titleEn: "The Photograph I Didn't Take",
    summaryTr: "Tanıklık ile müdahale arasındaki ahlaki gerilim.",
    glossary: {
      argue: "savunmak",
      editor: "editör",
      frame: "kadraj",
      image: "görüntü",
      reach: "(within arm's reach) kol mesafesinde",
      reaching: "(reaching up) elini uzatan",
    },
    model: {
      contactName: "War Photographer Dorian",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "me",
          time: "12:36",
          text: "Your most famous picture is the one you never took.",
          textTr: "En ünlü fotoğrafın hiç çekmediğin fotoğraf.",
        },
        {
          id: "m2",
          sender: "them",
          time: "12:37",
          text: "I had the light, the frame, and a boy reaching up from the water.",
          textTr:
            "Işık vardı, kadraj vardı ve sudan elini uzatan bir çocuk vardı.",
        },
        {
          id: "m3",
          sender: "me",
          time: "12:38",
          text: "And you put down the camera.",
          textTr: "Ve sen kamerayı bıraktın.",
        },
        {
          id: "m4",
          sender: "them",
          time: "12:40",
          text: "My editor asked for the picture. I gave him a wet coat.",
          textTr: "Editörüm fotoğrafı istedi. Ona ıslak bir palto verdim.",
        },
        {
          id: "m5",
          sender: "me",
          time: "12:41",
          text: "Others would argue that the image might have saved thousands.",
          textTr:
            "Başkaları o görüntünün binlercesini kurtarabileceğini savunurdu.",
        },
        {
          id: "m6",
          sender: "them",
          time: "12:43",
          text: "They might be right. But there was only one of them within arm's reach.",
          textTr: "Haklı olabilirler. Ama kol mesafesinde yalnızca biri vardı.",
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
            prompt: "When must a witness become a participant?",
            promptTr: "Bir tanık ne zaman katılımcı olmak zorundadır?",
          },
          {
            id: "p2",
            prompt: "Can a picture change history?",
            promptTr: "Bir fotoğraf tarihi değiştirebilir mi?",
          },
          {
            id: "p3",
            prompt: "Should we help one person or many?",
            promptTr: "Bir kişiye mi, çok kişiye mi yardım etmeliyiz?",
          },
          {
            id: "p4",
            prompt: "What have you chosen not to photograph?",
            promptTr: "Neyin fotoğrafını çekmemeyi seçtin?",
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
            prompt: "Justify a choice that others question.",
            promptTr: "Başkalarının sorguladığı bir seçimi gerekçelendir.",
          },
          {
            id: "b2",
            prompt: "Describe a photograph that does not exist.",
            promptTr: "Var olmayan bir fotoğrafı anlat.",
          },
          {
            id: "b3",
            prompt: "Speak for the editor who wanted the picture.",
            promptTr: "Fotoğrafı isteyen editör adına konuş.",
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
            prompt: "Is neutrality possible in a crisis?",
            promptTr: "Krizde tarafsızlık mümkün mü?",
          },
          {
            id: "c2",
            prompt: "Do images make us numb?",
            promptTr: "Görüntüler bizi duyarsızlaştırır mı?",
          },
          {
            id: "c3",
            prompt: "Is one life enough?",
            promptTr: "Tek bir hayat yeterli midir?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "I gave him a wet coat instead of a picture",
          speakWhenDoneTr: "Ona fotoğraf yerine ıslak bir palto verdim.",
          words: [
            { answer: "i", letters: ["i"] },
            { answer: "gave", letters: ["e", "g", "a", "v"] },
            { answer: "him", letters: ["m", "i", "h"] },
            { answer: "a", letters: ["a"] },
            { answer: "wet", letters: ["e", "t", "w"] },
            { answer: "coat", letters: ["c", "a", "t", "o"] },
            { answer: "instead", letters: ["n", "e", "d", "i", "t", "s", "a"] },
            { answer: "of", letters: ["f", "o"] },
            { answer: "a", letters: ["a"] },
            { answer: "picture", letters: ["u", "c", "i", "t", "e", "r", "p"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "You put down the camera",
          speakWhenDoneTr: "Kamerayı bıraktın.",
          words: [
            { answer: "you", letters: ["u", "o", "y"] },
            { answer: "put", letters: ["t", "u", "p"] },
            { answer: "down", letters: ["w", "o", "n", "d"] },
            { answer: "the", letters: ["h", "e", "t"] },
            { answer: "camera", letters: ["c", "r", "a", "a", "m", "e"] },
          ],
        },
      ],
    },
  },
  {
    id: "c2-speaking-the-art-of-not-knowing",
    level: "C2",
    title: "Bilmemenin Sanatı",
    titleEn: "The Art of Not Knowing",
    summaryTr: "Bilgiyle bilgelik arasındaki fark üzerine zarif bir atışma.",
    glossary: {
      bother: "rahatsız etmek",
      forfeited: "(hakkını) kaybettin",
      fortune: "servet",
      pass: "(pass on) pas geçmek",
      reward: "ödüllendirmek",
      scruple: "vicdani çekince",
      superbly: "harika biçimde",
    },
    model: {
      contactName: "Quizmaster Benedict",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "17:41",
          text: "You've known every answer for nine weeks. Why did you pass on that one?",
          textTr:
            "Dokuz haftadır her cevabı bildin. O soruda neden pas geçtin?",
        },
        {
          id: "m2",
          sender: "me",
          time: "17:42",
          text: "Because I had an answer and no idea whether I believed it.",
          textTr:
            "Çünkü bir cevabım vardı ama ona inanıp inanmadığımı bilmiyordum.",
        },
        {
          id: "m3",
          sender: "them",
          time: "17:44",
          text: "The rules reward the answer, not the belief.",
          textTr: "Kurallar inancı değil, cevabı ödüllendirir.",
        },
        {
          id: "m4",
          sender: "me",
          time: "17:45",
          text: "That's what began to bother me somewhere around week seven.",
          textTr:
            "Yedinci hafta civarında beni rahatsız etmeye başlayan da buydu.",
        },
        {
          id: "m5",
          sender: "them",
          time: "17:47",
          text: "You forfeited a fortune for a scruple.",
          textTr: "Bir vicdan meselesi uğruna bir servetten oldun.",
        },
        {
          id: "m6",
          sender: "me",
          time: "17:49",
          text: "Possibly, though I slept superbly, and I've been curious ever since.",
          textTr: "Olabilir ama harika uyudum ve o gün bugündür meraklıyım.",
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
            prompt: "What is the difference between knowledge and wisdom?",
            promptTr: "Bilgi ile bilgelik arasındaki fark nedir?",
          },
          {
            id: "p2",
            prompt: "When did you last say that you didn't know?",
            promptTr: "En son ne zaman bilmiyorum dedin?",
          },
          {
            id: "p3",
            prompt: "What do you believe but cannot prove?",
            promptTr: "Neye inanıyorsun ama kanıtlayamıyorsun?",
          },
          {
            id: "p4",
            prompt: "Does certainty kill curiosity?",
            promptTr: "Kesinlik merakı öldürür mü?",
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
            prompt: "Answer a question by questioning it.",
            promptTr: "Bir soruyu sorgulayarak yanıtla.",
          },
          {
            id: "b2",
            prompt: "Turn down a prize on principle.",
            promptTr: "İlke gereği bir ödülü geri çevir.",
          },
          {
            id: "b3",
            prompt: "Host a quiz with no right answers.",
            promptTr: "Doğru cevabı olmayan bir yarışma sun.",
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
            prompt: "Do we reward confidence over truth?",
            promptTr: "Gerçek yerine özgüveni mi ödüllendiriyoruz?",
          },
          {
            id: "c2",
            prompt: "Is doubt a luxury?",
            promptTr: "Şüphe bir lüks müdür?",
          },
          {
            id: "c3",
            prompt: "What would you give up a fortune for?",
            promptTr: "Ne uğruna bir servetten vazgeçerdin?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "The rules reward the answer and not the belief",
          speakWhenDoneTr: "Kurallar inancı değil, cevabı ödüllendirir.",
          words: [
            { answer: "the", letters: ["e", "t", "h"] },
            { answer: "rules", letters: ["r", "u", "e", "l", "s"] },
            { answer: "reward", letters: ["r", "a", "r", "w", "d", "e"] },
            { answer: "the", letters: ["e", "t", "h"] },
            { answer: "answer", letters: ["n", "s", "e", "w", "a", "r"] },
            { answer: "and", letters: ["a", "d", "n"] },
            { answer: "not", letters: ["o", "n", "t"] },
            { answer: "the", letters: ["h", "t", "e"] },
            { answer: "belief", letters: ["f", "e", "i", "b", "l", "e"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "I have been curious ever since",
          speakWhenDoneTr: "O gün bugündür meraklıyım.",
          words: [
            { answer: "i", letters: ["i"] },
            { answer: "have", letters: ["e", "v", "h", "a"] },
            { answer: "been", letters: ["e", "e", "n", "b"] },
            { answer: "curious", letters: ["s", "o", "u", "u", "c", "r", "i"] },
            { answer: "ever", letters: ["e", "e", "v", "r"] },
            { answer: "since", letters: ["n", "c", "e", "i", "s"] },
          ],
        },
      ],
    },
  },
  {
    id: "c2-speaking-a-letter-to-the-next-tenant",
    level: "C2",
    title: "Sonraki Kiracıya Mektup",
    titleEn: "A Letter to the Next Tenant",
    summaryTr: "Taşınırken geride ne bırakıldığı üzerine dokunaklı bir sohbet.",
    glossary: {
      invoice: "fatura",
      ladder: "taşınabilir merdiven",
      mention: "söz etmek",
      ought: "(ought to) -meli",
      plumber: "tesisatçı",
      stair: "basamak",
    },
    model: {
      contactName: "Neighbour Cornelius",
      contactStatus: "online",
      messages: [
        {
          id: "m1",
          sender: "them",
          time: "12:30",
          text: "You're leaving a letter for strangers? They'll only throw it out with the curtains.",
          textTr:
            "Yabancılara mektup mu bırakıyorsun? Onu perdelerle birlikte atarlar.",
        },
        {
          id: "m2",
          sender: "me",
          time: "12:32",
          text: "Perhaps, but someone ought to warn them about the third stair.",
          textTr:
            "Belki ama birinin onları üçüncü basamak konusunda uyarması gerek.",
        },
        {
          id: "m3",
          sender: "them",
          time: "12:33",
          text: "A plumber's invoice would tell them more about the house than you could.",
          textTr:
            "Bir tesisatçı faturası onlara ev hakkında senden fazlasını anlatır.",
        },
        {
          id: "m4",
          sender: "me",
          time: "12:35",
          text: "It wouldn't mention that the kitchen fills with gold at five in October.",
          textTr:
            "Ama mutfağın ekimde saat beşte altın rengine büründüğünden söz etmez.",
        },
        {
          id: "m5",
          sender: "them",
          time: "12:36",
          text: "You never told me that, in twenty years of borrowing my ladder.",
          textTr:
            "Merdivenimi ödünç aldığın yirmi yıl boyunca bunu bana hiç söylemedin.",
        },
        {
          id: "m6",
          sender: "me",
          time: "12:37",
          text: "Then come in, Cornelius. We have about four minutes before it starts.",
          textTr:
            "O zaman içeri gel Cornelius. Başlamasına yaklaşık dört dakika var.",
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
            prompt: "What would you write to the next person in your home?",
            promptTr: "Evinde senden sonra yaşayacak kişiye ne yazardın?",
          },
          {
            id: "p2",
            prompt: "Do places remember us?",
            promptTr: "Mekânlar bizi hatırlar mı?",
          },
          {
            id: "p3",
            prompt: "What beauty do you notice that others miss?",
            promptTr: "Başkalarının kaçırdığı hangi güzelliği fark edersin?",
          },
          {
            id: "p4",
            prompt: "How do you say goodbye to a place?",
            promptTr: "Bir yere nasıl veda edersin?",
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
            prompt: "Read aloud a letter to a stranger.",
            promptTr: "Bir yabancıya yazılmış bir mektubu sesli oku.",
          },
          {
            id: "b2",
            prompt: "Describe the light in a room you love.",
            promptTr: "Sevdiğin bir odadaki ışığı anlat.",
          },
          {
            id: "b3",
            prompt: "Tell a neighbour what you never said.",
            promptTr: "Bir komşuna hiç söylemediğin şeyi söyle.",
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
            prompt: "Is home a place or a habit?",
            promptTr: "Ev bir yer midir, alışkanlık mı?",
          },
          {
            id: "c2",
            prompt: "Do we see what is familiar?",
            promptTr: "Tanıdık olanı görüyor muyuz?",
          },
          {
            id: "c3",
            prompt: "What do we leave behind?",
            promptTr: "Geride ne bırakırız?",
          },
        ],
        hint: "Tüm kartlar bitene kadar devam et.",
      },
      anagram: [
        {
          id: "anagram-1",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "The kitchen fills with gold in October",
          speakWhenDoneTr: "Mutfak ekimde altın rengine bürünür.",
          words: [
            { answer: "the", letters: ["h", "t", "e"] },
            { answer: "kitchen", letters: ["c", "h", "k", "t", "e", "n", "i"] },
            { answer: "fills", letters: ["l", "l", "s", "f", "i"] },
            { answer: "with", letters: ["t", "h", "i", "w"] },
            { answer: "gold", letters: ["o", "l", "g", "d"] },
            { answer: "in", letters: ["n", "i"] },
            { answer: "october", letters: ["b", "o", "o", "r", "c", "t", "e"] },
          ],
        },
        {
          id: "anagram-2",
          hint: "Cümleyi kur, sonra bu cümle hakkında konuş.",
          speakWhenDone: "Someone ought to warn them about the stair",
          speakWhenDoneTr: "Birinin onları basamak konusunda uyarması gerek.",
          words: [
            { answer: "someone", letters: ["n", "o", "s", "o", "e", "e", "m"] },
            { answer: "ought", letters: ["g", "h", "t", "o", "u"] },
            { answer: "to", letters: ["o", "t"] },
            { answer: "warn", letters: ["w", "r", "a", "n"] },
            { answer: "them", letters: ["e", "m", "h", "t"] },
            { answer: "about", letters: ["o", "a", "b", "u", "t"] },
            { answer: "the", letters: ["h", "t", "e"] },
            { answer: "stair", letters: ["s", "r", "t", "i", "a"] },
          ],
        },
      ],
    },
  },
];
