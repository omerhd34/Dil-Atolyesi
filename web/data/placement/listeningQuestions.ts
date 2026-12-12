import type { CefrLevel } from "@/data/grammar/cefrLevel";
import type { PlacementMultipleChoiceQuestion } from "@/data/placement/questions";

function listeningChoice(
  id: string,
  level: CefrLevel,
  listenText: string,
  prompt: string,
  options: readonly [string, string, string, string],
  answerIndex: 0 | 1 | 2 | 3,
): PlacementMultipleChoiceQuestion {
  return {
    id,
    level,
    skill: "listening",
    type: "multiple_choice",
    listenText,
    prompt,
    options,
    answerIndex,
  };
}

export const listeningPlacementQuestions: readonly PlacementMultipleChoiceQuestion[] =
  [
    listeningChoice(
      "l53",
      "A2",
      "Hi, can I have a tea and a cheese sandwich, please? I'll have it here.",
      "What does the speaker order?",
      [
        "Coffee and a cake",
        "Tea and a cheese sandwich",
        "Water and a salad",
        "Tea to take away",
      ],
      1,
    ),
    listeningChoice(
      "l54",
      "A2",
      "The next train to London leaves at half past four from platform two.",
      "When does the train to London leave?",
      [
        "At four o'clock",
        "At half past four",
        "At quarter to five",
        "At platform two tomorrow",
      ],
      1,
    ),
    listeningChoice(
      "l55",
      "B1",
      "Hi, it's Nisa. I can't come to the meeting tomorrow because my son is ill. I'll send the report tonight.",
      "Why can't Nisa go to the meeting?",
      [
        "She has not finished the report",
        "The meeting was cancelled",
        "Her son is ill",
        "She is sending the report tomorrow",
      ],
      2,
    ),
    listeningChoice(
      "l56",
      "B1",
      "If it rains this afternoon, we'll stay in the museum. If it's sunny, we'll go to the park instead.",
      "What will they do if it rains?",
      [
        "Go to the park",
        "Stay in the museum",
        "Cancel the afternoon",
        "Wait until tomorrow",
      ],
      1,
    ),
    listeningChoice(
      "l57",
      "B2",
      "The client liked the design, but they want the launch moved from March to May so the team has time to test it.",
      "Why do they want to move the launch?",
      [
        "The client disliked the design",
        "March is already fully booked",
        "The team needs time to test it",
        "The launch is cheaper in May",
      ],
      2,
    ),
    listeningChoice(
      "l58",
      "B2",
      "I enjoyed the role, though the commute was nearly two hours. That's the main reason I'm looking for something closer to home.",
      "Why is the speaker looking for a new job?",
      [
        "They disliked the role",
        "The commute was too long",
        "They want a higher salary",
        "The company is closing",
      ],
      1,
    ),
    listeningChoice(
      "l59",
      "C1",
      "The study does not claim that sleep causes better memory. It only shows that people who slept after learning recalled more the next day.",
      "What does the speaker say about the study?",
      [
        "It proves that sleep causes better memory",
        "It found no link between sleep and recall",
        "It shows a link, but not that sleep causes better memory",
        "It says people should stop sleeping after study",
      ],
      2,
    ),
    listeningChoice(
      "l60",
      "C1",
      "The council has not cancelled the festival. It has postponed it until the river level falls and the park is safe to use.",
      "What has the council done about the festival?",
      [
        "Cancelled it for good",
        "Moved it to another city",
        "Postponed it until the park is safe",
        "Opened the park despite the river",
      ],
      2,
    ),
  ];
