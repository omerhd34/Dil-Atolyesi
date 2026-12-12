import type { CefrLevel } from "@/data/grammar/cefrLevel";
import type { PlacementMultipleChoiceQuestion } from "@/data/placement/questions";

function listeningChoice(
  id: string,
  level: CefrLevel,
  listenText: string,
  prompt: string,
  options: readonly [string, string, string, string],
  answerIndex: 0 | 1 | 2 | 3,
  listenLines?: readonly { text: string; gender: "female" | "male" }[],
): PlacementMultipleChoiceQuestion {
  return {
    id,
    level,
    skill: "listening",
    type: "multiple_choice",
    listenText,
    listenLines,
    prompt,
    options,
    answerIndex,
  };
}

export const listeningPlacementQuestions: readonly PlacementMultipleChoiceQuestion[] =
  [
    listeningChoice(
      "154",
      "A2",
      "After finding the right size for his customers in the style of their choice, Ömer lets them stroll around to ensure a good fit. After all, nobody wants to have blisters on their heels or ankles due to loosely fitting merchandise. What Ömer loves most about his job is seeing his customers' satisfied faces when they walk out of the shop in the season's trendiest kicks.",
      "Which of the following items are most likely sold where Ömer works?",
      ["shoes", "jewelry", "knives", "underwear"],
      0,
    ),
    listeningChoice(
      "155",
      "B1",
      "",
      "What is the woman concerned about?",
      [
        "The report will not be ready for Monday",
        "She wants time to check part of it carefully",
        "The Berlin office made mistakes",
        "The report is already completely finished",
      ],
      1,
      [
        {
          text: "Did you manage to finish the quarterly report?",
          gender: "male",
        },
        {
          text: "I got most of it done, but the figures from the Berlin office only came in last night, so I haven't had a chance to check them properly.",
          gender: "female",
        },
        {
          text: "As long as it's ready for Monday's meeting.",
          gender: "male",
        },
        {
          text: "It will be. I'd just rather not rush the last part.",
          gender: "female",
        },
      ],
    ),
    listeningChoice(
      "158",
      "C1",
      "The report is being described as a breakthrough. It is worth reading the report. It finds that the treatment helped a subgroup of patients, a subgroup identified after the results came in, not before. The authors say so themselves in the discussion on page 41. The press release does not mention page 41. I don't think anyone is lying. I think the summary was written by someone who wanted the finding to be true, and the finding obliged.",
      "What is the speaker's main criticism?",
      [
        "The subgroup was defined after the results were known",
        "The treatment worked only for patients chosen in advance",
        "The authors buried their caveat in the discussion",
        "The press release contradicts the report's own numbers",
      ],
      0,
    ),
    listeningChoice(
      "163",
      "A2",
      "Jim has been a vegetarian for seven years. Before that, he was a chef in a famous steakhouse. Now he lives in the city with his dog.",
      "Which statement about Jim is true?",
      [
        "Jim lives in the country on a vegetable farm.",
        "Jim does not eat meat.",
        "Jim was a chef in a famous vegetarian restaurant.",
        "Jim lives in the city with his gerbil.",
      ],
      1,
    ),
    listeningChoice(
      "157",
      "B2",
      "The renovation turned out better than we'd feared. The budget did creep up, and there were a couple of weeks where I wondered if we'd ever move back in. But now that it's done, I can barely remember the disruption. I'd say it was worth every penny, though I'm not sure I'd have the patience to go through it again.",
      "What is the speaker's overall attitude?",
      [
        "Satisfied with the result but reluctant to repeat it",
        "Regretful about the money and time",
        "Eager to start another project soon",
        "Disappointed it went over budget",
      ],
      0,
    ),
    listeningChoice(
      "156",
      "B1",
      "",
      "What do the speakers want to make sure of?",
      [
        "They finish on time without letting the quality drop",
        "They reduce the cost of the project",
        "They follow the company's official procedures",
        "They respond to complaints from the client",
      ],
      0,
      [
        {
          text: "Good morning. Have you received the updated project timeline? We have a new deadline for next week.",
          gender: "male",
        },
        {
          text: "Yes, I've seen it. Given the compressed schedule, we should adopt an agile approach to ensure timely delivery without sacrificing quality.",
          gender: "female",
        },
        {
          text: "Agreed. We can also consider implementing a sprint cycle and allocate resources accordingly.",
          gender: "male",
        },
        {
          text: "Excellent idea. Let's discuss further steps during the project meeting later today.",
          gender: "female",
        },
      ],
    ),
    listeningChoice(
      "160",
      "A2",
      "",
      "How many people are in the woman's group?",
      ["Two", "Seven", "Six", "Four"],
      2,
      [
        {
          text: "Hi, I booked a table for 7:30 under Marsh.",
          gender: "female",
        },
        {
          text: "I've got a Marsh at 8, party of 4.",
          gender: "male",
        },
        {
          text: "That's not us. 7:30 and there are 6 of us.",
          gender: "female",
        },
        {
          text: "Ah, two bookings, same name. Yours is the 7:30, table for 6.",
          gender: "male",
        },
        {
          text: "Perfect.",
          gender: "female",
        },
      ],
    ),
    listeningChoice(
      "162",
      "A2",
      "Attention shoppers, the store will close in 20 minutes at 9 o'clock. Please bring your items to the checkouts at the front of the store now. The customer service desk is already closed, so if you need a refund or an exchange, please come back tomorrow morning. Thank you for shopping with us.",
      "What should a customer who wants a refund do?",
      [
        "Come back tomorrow",
        "Go to the customer service desk",
        "Go to the checkouts",
        "Wait twenty minutes",
      ],
      0,
    ),
    listeningChoice(
      "153",
      "A2",
      "Flight number BH2035 is now arriving at gate 34.",
      "Where are you?",
      ["A train station", "A bus station", "An airport", "A ferry terminal"],
      2,
    ),
    listeningChoice(
      "159",
      "B1",
      "Kathy is doing very well at school, and she just got a part-time job as an apprentice nurse. By the time she graduates from nursing school, she will have acquired enough experience to get a fantastic job. She will have also saved enough money to get her own apartment right out of college.",
      "Which statement about Kathy is true?",
      [
        "Kathy will get nursing experience before she graduates.",
        "Kathy will save money after she graduates from college.",
        "Kathy has enough money to get an apartment for herself.",
        "Kathy has found a really good job because she has experience.",
      ],
      0,
    ),
    listeningChoice(
      "164",
      "C1",
      "",
      "What is the woman's view of the novel?",
      [
        "She finds the history accurate but the characters flat",
        "She likes the characters but doubts the history",
        "She finds the novel dull and unconvincing",
        "She values scientific accuracy over storytelling",
      ],
      1,
      [
        {
          text: "Rather miserable characters, but assured portraits.",
          gender: "female",
        },
        {
          text: "Um, what I valued as well was the atmosphere Swallow creates, the sense that everything he created felt right within the time and place. Did you find that?",
          gender: "male",
        },
        {
          text: "Um, as a scientist, I always come to books with a critical eye for technical details. As I say, Joe Bean and his family as people rang incredibly true for me. I found myself doubting whether certain incidents, um, certain assumptions squared with the period in which the book is set.",
          gender: "female",
        },
      ],
    ),
    listeningChoice(
      "161",
      "C1",
      "",
      "What is the man's opinion of the film?",
      [
        "He was disappointed, despite its qualities",
        "He admired the film as a whole",
        "He was angry about the money",
        "He could not make up his mind",
      ],
      0,
      [
        {
          text: "So, what did you think?",
          gender: "female",
        },
        {
          text: "It was certainly ambitious.",
          gender: "male",
        },
        {
          text: "That's not an answer.",
          gender: "female",
        },
        {
          text: "The photography was beautiful, genuinely, and the first hour holds together.",
          gender: "male",
        },
        {
          text: "And after that?",
          gender: "female",
        },
        {
          text: "After that, I became aware of the seats.",
          gender: "male",
        },
        {
          text: "You could have left.",
          gender: "female",
        },
        {
          text: "I'd paid, and I kept hoping it would earn the ending.",
          gender: "male",
        },
        {
          text: "Did it?",
          gender: "female",
        },
        {
          text: "It ended.",
          gender: "male",
        },
      ],
    ),
  ];
