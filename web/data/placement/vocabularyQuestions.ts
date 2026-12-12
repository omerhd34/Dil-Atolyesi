import type { CefrLevel } from "@/data/grammar/cefrLevel";
import type { PlacementMultipleChoiceQuestion } from "@/data/placement/questions";

function vocabularyChoice(
  id: string,
  level: CefrLevel,
  prompt: string,
  options: readonly [string, string, string, string],
  answerIndex: 0 | 1 | 2 | 3,
): PlacementMultipleChoiceQuestion {
  return {
    id,
    level,
    skill: "vocabulary",
    type: "multiple_choice",
    prompt,
    options,
    answerIndex,
  };
}

export const vocabularyPlacementQuestions: readonly PlacementMultipleChoiceQuestion[] =
  [
    vocabularyChoice(
      "v31",
      "A2",
      "She felt very ______ after the long journey, so she took a rest.",
      ["hunger", "hungrily", "hungry", "hungers"],
      2,
    ),
    vocabularyChoice(
      "v32",
      "A2",
      "Hello, this is Ömer. Could I ______ to Vildan, please?",
      ["say", "tell", "call", "speak"],
      3,
    ),
    vocabularyChoice(
      "v33",
      "B1",
      "The manager gave a clear ______ of the new safety rules.",
      ["explanation", "explanatory", "explaining", "explainer"],
      0,
    ),
    vocabularyChoice(
      "v34",
      "B1",
      "Visitors must ______ a permit from the site office before entering.",
      ["acquire", "obtain", "procure", "get"],
      1,
    ),
    vocabularyChoice(
      "v35",
      "B1",
      "After eight hours of meetings, everyone in the room looked completely ______.",
      ["exhausting", "exhausted", "exhaust", "exhaustive"],
      1,
    ),
    vocabularyChoice(
      "v36",
      "A2",
      "The car park is ______ to the restaurant.",
      ["next", "opposite", "behind", "in front"],
      0,
    ),
    vocabularyChoice(
      "v37",
      "A2",
      "It's cold so you should ______ on a warm jacket.",
      ["put", "wear", "dress", "take"],
      0,
    ),
    vocabularyChoice(
      "v38",
      "B1",
      "Although she works full time, she still manages to ______ a significant portion of her evenings reading novels.",
      ["take", "use", "spend", "do"],
      2,
    ),
    vocabularyChoice(
      "v39",
      "B2",
      "She has an excellent ______ of the subject, even though she only started studying it last year.",
      ["grip", "grasp", "hold", "catch"],
      1,
    ),
    vocabularyChoice(
      "v40",
      "B2",
      "The commute to work takes two hours every day, but it's the only job available, so you'll just have to ______.",
      ["fall through it", "put up with it", "call it off", "bring it about"],
      1,
    ),
    vocabularyChoice(
      "v41",
      "A2",
      "Nisa will look ______ our dogs while we're on holiday.",
      ["at", "for", "into", "after"],
      3,
    ),
    vocabularyChoice(
      "v42",
      "B1",
      "______ the results were published, the phone started ringing.",
      ["At once", "The minute", "During", "By the time"],
      1,
    ),
    vocabularyChoice(
      "v43",
      "B1",
      "The deadline's tomorrow and we've barely started. We'd better ______.",
      ["get going", "get through", "get ahead", "get by"],
      0,
    ),
    vocabularyChoice(
      "v44",
      "B2",
      "The witness could only ______ the suspect's face for a moment before he ran off.",
      ["watch", "stare", "glance", "glimpse"],
      3,
    ),
  ];
