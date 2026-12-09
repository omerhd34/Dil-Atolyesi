import type { MultipleChoiceExercise } from "@/data/grammar/types";
import { buildMcByLevel, type GameMcFn } from "@/data/games/content/shared";

function sentenceMc(
  mc: GameMcFn,
  id: string,
  sentence: string,
  options: readonly string[],
  correctIndex: number,
  extras?: { hint?: string; explanation?: string },
): MultipleChoiceExercise {
  return mc(id, sentence, options, correctIndex, {
    ...extras,
    speakText: sentence.trim(),
  });
}

export const tenseFinderByLevel = buildMcByLevel({
  A1: (mc) => [
    sentenceMc(
      mc,
      "tf-a1-1",
      "Nisa works in a hospital.",
      ["Present Simple", "Past Simple", "Present Continuous", "Future"],
      0,
      {
        hint: "Geniş zaman: genel durum/alışkanlık; üçüncü tekil **-s** (**works**).",
      },
    ),
    sentenceMc(
      mc,
      "tf-a1-2",
      "We are learning English now.",
      [
        "Present Continuous",
        "Present Simple",
        "Past Continuous",
        "Present Perfect",
      ],
      0,
      {
        hint: "**are learning** = **be + V-ing**; **now** şu an devam eden eylemi gösterir.",
      },
    ),
    sentenceMc(
      mc,
      "tf-a1-3",
      "They visited Ankara last year.",
      ["Past Simple", "Present Simple", "Present Perfect", "Past Perfect"],
      0,
      {
        hint: "**visited** düzensiz de olsa V2; **last year** geçmiş zaman işaretidir.",
      },
    ),
  ],
  A2: (mc) => [
    sentenceMc(
      mc,
      "tf-a2-1",
      "I have lived here for five years.",
      ["Present Perfect", "Past Simple", "Present Simple", "Future Perfect"],
      0,
      {
        hint: "**have + V3**; **for five years** geçmişten bugüne süren deneyim.",
      },
    ),
    sentenceMc(
      mc,
      "tf-a2-2",
      "At 8 p.m. she was cooking dinner.",
      [
        "Past Continuous",
        "Past Simple",
        "Present Continuous",
        "Present Perfect",
      ],
      0,
      {
        hint: "Geçmişte belirli anda süren eylem: **was + V-ing**.",
      },
    ),
    sentenceMc(
      mc,
      "tf-a2-3",
      "We will travel next month.",
      ["Future (will)", "Going to", "Present Continuous", "Present Perfect"],
      0,
      {
        hint: "**will + yalın fiil**; **next month** gelecek zaman ipucudur.",
      },
    ),
  ],
  B1: (mc) => [
    sentenceMc(
      mc,
      "tf-b1-1",
      "By next June I will have graduated.",
      ["Future Perfect", "Future Simple", "Present Perfect", "Past Perfect"],
      0,
      {
        hint: "**By** + gelecek tarih → o ana kadar bitecek eylem: **will have + V3**.",
      },
    ),
    sentenceMc(
      mc,
      "tf-b1-2",
      "Ömer said he had forgotten his keys.",
      ["Past Perfect", "Past Simple", "Present Perfect", "Future Perfect"],
      0,
      {
        hint: "Dolaylı anlatımda «söyledi»den **önce** olan için **had + V3**.",
      },
    ),
    sentenceMc(
      mc,
      "tf-b1-3",
      "The bridge is being repaired.",
      [
        "Present Continuous Passive",
        "Past Simple",
        "Present Perfect",
        "Modal Passive",
      ],
      0,
      {
        hint: "Şu an süren edilgen: **is being + V3**.",
      },
    ),
  ],
  B2: (mc) => [
    sentenceMc(
      mc,
      "tf-b2-1",
      "Had I known, I would have acted differently.",
      [
        "Third Conditional",
        "Second Conditional",
        "Mixed Conditional",
        "Past Perfect",
      ],
      0,
      {
        hint: "Geçmişte olmayan koşul: **Had + özne + V3**, sonuç **would have + V3** → Tip III.",
      },
    ),
    sentenceMc(
      mc,
      "tf-b2-2",
      "Nisa tends to interrupt people.",
      ["Present Simple + tend to", "Present Continuous", "Modal", "Passive"],
      0,
      {
        hint: "**tends to + yalın fiil** alışkanlık/eğilim anlatır; geniş zaman kalıbıdır.",
      },
    ),
  ],
  C1: (mc) => [
    sentenceMc(
      mc,
      "tf-c1-1",
      "Little did he realize the consequences.",
      ["Inversion after negative adverb", "Passive", "Cleft", "Ellipsis"],
      0,
      {
        hint: "Olumsuz zarftan sonra devrik: **Little did + özne + yalın fiil…**",
      },
    ),
  ],
  C2: (mc) => [
    sentenceMc(
      mc,
      "tf-c2-1",
      "Were the circumstances different, outcomes might vary.",
      [
        "Subjunctive / inverted conditional",
        "Reported speech",
        "Nominal clause",
        "Gerund",
      ],
      0,
      {
        hint: "Hayali durum: **Were + özne…** (to be devrik) + **might + V1**.",
      },
    ),
  ],
});
