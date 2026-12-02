import { buildMcByLevel } from "@/data/games/content/shared";

export const speakingMatchByLevel = buildMcByLevel({
  A1: (mc) => [
    mc(
      "sm-a1-1",
      "Birisi **How are you?** dediğinde en doğal yanıt hangisi?",
      [
        "I'm fine, thanks. And you?",
        "My name is Emre.",
        "It's on the table.",
        "She is a teacher.",
      ],
      0,
      { speakText: "How are you?" },
    ),
    mc(
      "sm-a1-2",
      "Birisi **Nice to meet you.** dediğinde en doğal yanıt hangisi?",
      [
        "Nice to meet you too.",
        "I am twelve years old.",
        "The shop is closed.",
        "We live in Ankara.",
      ],
      0,
      { speakText: "Nice to meet you." },
    ),
  ],
  A2: (mc) => [
    mc(
      "sm-a2-1",
      "Restoranda garson **Are you ready to order?** diye soruyor. En uygun yanıt hangisi?",
      [
        "Yes, I'd like the chicken soup, please.",
        "The museum opens at nine.",
        "I don't have a car.",
        "It rained yesterday.",
      ],
      0,
      { speakText: "Are you ready to order?" },
    ),
  ],
  B1: (mc) => [
    mc(
      "sm-b1-1",
      "İş görüşmesinde **Could you tell me about a challenge you faced at work?** sorusuna uygun başlangıç hangisi?",
      [
        "Certainly. Last year our team had to deliver a project with a tight deadline.",
        "I usually have coffee at eight.",
        "The office is near the station.",
        "My favourite colour is blue.",
      ],
      0,
      {
        speakText: "Could you tell me about a challenge you faced at work?",
      },
    ),
  ],
  B2: (mc) => [
    mc(
      "sm-b2-1",
      "Bir meslektaş **I'm not sure this approach will work.** diyor. İş birliğini sürdüren yanıt hangisi?",
      [
        "I see your point. What if we test a smaller version first?",
        "You are always wrong.",
        "Let's change the subject.",
        "I don't want to talk about it.",
      ],
      0,
      { speakText: "I'm not sure this approach will work." },
    ),
  ],
  C1: (mc) => [
    mc(
      "sm-c1-1",
      "Panelde moderatör **How would you respond to critics of this policy?** diye soruyor. En uygun açılış hangisi?",
      [
        "I'd acknowledge their concerns and explain the safeguards we've built in.",
        "Critics never understand anything.",
        "Let's skip that question.",
        "I prefer not to speak English.",
      ],
      0,
      {
        speakText: "How would you respond to critics of this policy?",
      },
    ),
  ],
  C2: (mc) => [
    mc(
      "sm-c2-1",
      "Konferansta **Your conclusion seems to rely on a narrow data set.** eleştirisine profesyonel yanıt hangisi?",
      [
        "That's a fair observation; the follow-up study widens the sample considerably.",
        "The data are perfect, end of discussion.",
        "I didn't write the paper.",
        "Please ask someone else.",
      ],
      0,
      {
        speakText: "Your conclusion seems to rely on a narrow data set.",
      },
    ),
  ],
});
