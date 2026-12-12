import type { CefrLevel } from "@/data/grammar/cefrLevel";
import type { PlacementMultipleChoiceQuestion } from "@/data/placement/questions";

function readingChoice(
  id: string,
  level: CefrLevel,
  passage: string,
  prompt: string,
  options: readonly [string, string, string, string],
  answerIndex: 0 | 1 | 2 | 3,
): PlacementMultipleChoiceQuestion {
  return {
    id,
    level,
    skill: "reading",
    type: "multiple_choice",
    passage,
    prompt,
    options,
    answerIndex,
  };
}

export const readingPlacementQuestions: readonly PlacementMultipleChoiceQuestion[] =
  [
    readingChoice(
      "r45",
      "A2",
      "Ömer arranged to meet his cousin at the station at six. His train was delayed, and by the time he arrived it was almost seven. His cousin had waited for a while and then gone to a café nearby to keep warm.",
      "Where was Ömer's cousin by the time he arrived?",
      [
        "Still waiting at the station",
        "At the station at six",
        "In a café nearby",
        "On the delayed train",
      ],
      2,
    ),
    readingChoice(
      "r46",
      "A2",
      "Nisa had a big project due for her history class. She had spent the past few days researching the topic and writing her paper. Despite feeling tired, she decided to stay up late to complete the project.",
      "What did Nisa decide to do, even though she was tired?",
      [
        "Stay up late to finish the project",
        "Start her research the next morning",
        "Ask her teacher for more time",
        "Hand in the paper unfinished",
      ],
      0,
    ),
    readingChoice(
      "r47",
      "B1",
      "Ömer walks to work instead of driving. It takes him thirty minutes each way, which is longer than the drive, but he says the walk is the only quiet part of his day and he would miss it.",
      "Why does Ömer choose to walk rather than drive?",
      [
        "It takes thirty minutes each way",
        "It is quicker than driving",
        "The drive would take longer",
        "It is the only quiet part of his day",
      ],
      3,
    ),
    readingChoice(
      "r48",
      "B1",
      "When Ömer first moved to New York, he found the city overwhelming. However, as months passed by, he adapted to the city's fast pace and now enjoys the diverse culture and opportunities it offers.",
      "How did Ömer's perception of New York change over time?",
      [
        "He still finds the city overwhelming but has adjusted to the people.",
        "He initially enjoyed the city but now finds it too fast-paced.",
        "He found it overwhelming at first but now appreciates its culture and energy.",
        "He disliked the culture and still avoids crowded areas in New York.",
      ],
      2,
    ),
    readingChoice(
      "r49",
      "C1",
      "For much of the twentieth century, city planners treated parks as pleasant but optional additions — the first thing cut when budgets tightened. That attitude has quietly reversed. As cities have grown denser and summers hotter, green spaces have come to be seen less as decoration than as infrastructure, performing measurable work that concrete cannot.\n\nNone of this makes parks simple to provide. Land in crowded cities is expensive, and a space meant for everyone must be designed with unusual care, or it risks serving no one well. But the old question — whether a city can afford its parks — is increasingly giving way to a sharper one: whether it can afford to be without them.",
      "What central change in thinking does the passage describe?",
      [
        "Parks are now seen as essential infrastructure, not optional decoration",
        "Cities have found parks cheap and easy to build",
        "Cities increasingly regard parks as too expensive to be worth providing",
        "Planners have stopped cutting park budgets entirely",
      ],
      0,
    ),
    readingChoice(
      "r50",
      "C1",
      "Public discourse often treats technological progress as a positive force, assuming that innovation will automatically improve society. Such assumptions overlook an important limit. Without ethical oversight and regulation, innovation can reinforce power imbalances, deepen economic inequality, and marginalize vulnerable groups.",
      "According to the passage, what can innovation do without ethical oversight?",
      [
        "Reinforce power imbalances and deepen inequality",
        "Automatically improve society",
        "Replace the need for regulation",
        "Reduce the influence of public discourse",
      ],
      0,
    ),
    readingChoice(
      "r51",
      "B2",
      "Despite the widespread benefits of immunization, there is a section of society that holds onto the belief that vaccinations could lead to unwanted side effects. The misconceptions and fear often hinder efforts to eradicate certain preventable diseases.",
      "What is the main obstacle in eradicating preventable diseases, as per the text?",
      [
        "The benefits of immunization.",
        "Misconceptions and fear regarding vaccinations.",
        "Unwanted side effects of vaccinations.",
        "The belief that vaccinations are unnecessary.",
      ],
      1,
    ),
    readingChoice(
      "r52",
      "C1",
      "While numerous studies underscore the relationship between education and societal development, we must be cautious not to mistake correlation for causation. The evolution of society is the result of a complex interplay of numerous factors, of which education is undoubtedly an integral part, but not the only driving force.",
      "What does the author imply about studies linking education to societal development?",
      [
        "They prove that education, more than any other factor, drives a society's development.",
        "Their findings are unreliable and should be set aside when explaining social change.",
        "They show a real connection, but not that education alone causes development.",
        "They overlook the connection between education and the broader development of society.",
      ],
      2,
    ),
  ];
