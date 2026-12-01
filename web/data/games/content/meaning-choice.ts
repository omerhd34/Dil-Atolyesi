import type { MultipleChoiceExercise } from "@/data/grammar/types";
import { buildMcByLevel } from "@/data/games/content/shared";

export const meaningChoiceByLevel = buildMcByLevel({
  A1: (mc) => [
    mc("mc-a1-1", "book", ["kitap", "defter", "kalem", "masa"], 0, {
      speakText: "book",
    }),
    mc("mc-a1-2", "happy", ["mutlu", "üzgün", "yorgun", "aç"], 0, {
      speakText: "happy",
    }),
    mc("mc-a1-3", "expensive", ["pahalı", "ucuz", "büyük", "küçük"], 0, {
      speakText: "expensive",
    }),
    mc(
      "mc-a1-4",
      "to understand",
      ["anlamak", "konuşmak", "yazmak", "dinlemek"],
      0,
    ),
  ],
  A2: (mc) => [
    mc("mc-a2-1", "although", ["rağmen", "çünkü", "eğer", "için"], 0),
    mc(
      "mc-a2-2",
      "borrow",
      ["ödünç almak", "vermek", "satmak", "kaybetmek"],
      0,
    ),
    mc("mc-a2-3", "environment", ["çevre", "hava", "şehir", "doğa"], 0),
    mc("mc-a2-4", "suddenly", ["aniden", "yavaşça", "genellikle", "asla"], 0),
  ],
  B1: (mc) => [
    mc("mc-b1-1", "consequence", ["sonuç", "sebep", "öneri", "şans"], 0),
    mc("mc-b1-2", "reliable", ["güvenilir", "tehlikeli", "geçici", "nadir"], 0),
    mc(
      "mc-b1-3",
      "persuade",
      ["ikna etmek", "unutmak", "kaçmak", "saklamak"],
      0,
    ),
  ],
  B2: (mc) => [
    mc("mc-b2-1", "ambiguous", ["belirsiz", "kesin", "basit", "hızlı"], 0),
    mc(
      "mc-b2-2",
      "feasible",
      ["uygulanabilir", "imkânsız", "gereksiz", "geçici"],
      0,
    ),
  ],
  C1: (mc) => [
    mc("mc-c1-1", "nuance", ["ince ayrım", "hata", "kural", "örnek"], 0),
    mc(
      "mc-c1-2",
      "undermine",
      ["zayıflatmak", "desteklemek", "başlamak", "bitirmek"],
      0,
    ),
  ],
  C2: (mc) => [
    mc("mc-c2-1", "ephemeral", ["geçici", "kalıcı", "belirgin", "zorunlu"], 0),
  ],
});
