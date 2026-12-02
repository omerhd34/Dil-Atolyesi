import { buildMcByLevel } from "@/data/games/content/shared";

export const readingHeadlineByLevel = buildMcByLevel({
  A1: (mc) => [
    mc(
      "rh-a1-1",
      "**Tom has a small dog. The dog is brown. Tom walks with his dog every evening.**\n\nMetne en uygun başlık hangisi?",
      [
        "Tom and his dog",
        "A day at school",
        "Cooking at home",
        "Travelling by bus",
      ],
      0,
      {
        hint: "Metindeki ana kişi ve konuya odaklan.",
      },
    ),
    mc(
      "rh-a1-2",
      "**Sara likes apples. She eats an apple for breakfast. Her brother likes bananas.**\n\nMetne en uygun başlık hangisi?",
      [
        "Fruit for breakfast",
        "A football match",
        "Sara's new job",
        "Rain in winter",
      ],
      0,
    ),
  ],
  A2: (mc) => [
    mc(
      "rh-a2-1",
      "**Last weekend, we visited my grandparents in the countryside. We helped in the garden and ate homemade soup.**\n\nMetne en uygun başlık hangisi?",
      [
        "A weekend in the countryside",
        "Buying a new phone",
        "Lessons at university",
        "A storm at sea",
      ],
      0,
    ),
  ],
  B1: (mc) => [
    mc(
      "rh-b1-1",
      "**Many cities are trying to reduce traffic by encouraging people to cycle. Safe bike lanes and rental schemes are becoming more common.**\n\nMetne en uygun başlık hangisi?",
      [
        "Cities promote cycling",
        "History of the bicycle",
        "How to repair a bike",
        "Famous cycling races",
      ],
      0,
    ),
  ],
  B2: (mc) => [
    mc(
      "rh-b2-1",
      "**The museum's new exhibit blends traditional crafts with digital art, inviting visitors to touch screens that reveal stories behind each object.**\n\nMetne en uygun başlık hangisi?",
      [
        "When heritage meets technology",
        "Ticket prices at the museum",
        "How to become an artist",
        "A guide to local restaurants",
      ],
      0,
    ),
  ],
  C1: (mc) => [
    mc(
      "rh-c1-1",
      "**Researchers argue that short, frequent breaks during study improve retention more than marathon sessions, provided learners actively recall material rather than passively reread notes.**\n\nMetne en uygun başlık hangisi?",
      [
        "Smarter study breaks",
        "Why students dislike exams",
        "Building new classrooms",
        "Funding for sports clubs",
      ],
      0,
    ),
  ],
  C2: (mc) => [
    mc(
      "rh-c2-1",
      "**The memoir opens not with chronology but with a single overheard conversation on a train, a structural choice that signals how memory will fracture and recombine throughout the narrative.**\n\nMetne en uygun başlık hangisi?",
      [
        "Memory shaped on the page",
        "How to buy train tickets",
        "A biography of the author",
        "Daily routines of commuters",
      ],
      0,
    ),
  ],
});
