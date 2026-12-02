import { buildMcByLevel } from "@/data/games/content/shared";

export const listeningCatchByLevel = buildMcByLevel({
  A1: (mc) => [
    mc(
      "lc-a1-1",
      "Cümleyi dinle ve doğru Türkçe anlamı seç.",
      ["Merhaba.", "Hoşça kal.", "Teşekkürler.", "Lütfen."],
      0,
      { speakText: "Hello." },
    ),
    mc(
      "lc-a1-2",
      "Cümleyi dinle ve doğru Türkçe anlamı seç.",
      [
        "Ben iyiyim, teşekkürler.",
        "Benim adım Ali.",
        "Bu kitap yeni.",
        "Yağmur yağıyor.",
      ],
      0,
      { speakText: "I'm fine, thank you." },
    ),
  ],
  A2: (mc) => [
    mc(
      "lc-a2-1",
      "Cümleyi dinle ve doğru Türkçe anlamı seç.",
      [
        "Yarın sinemaya gideceğiz.",
        "Dün sinemadaydık.",
        "Film hiç başlamadı.",
        "Biletler çok pahalıydı.",
      ],
      0,
      { speakText: "We are going to the cinema tomorrow." },
    ),
  ],
  B1: (mc) => [
    mc(
      "lc-b1-1",
      "Cümleyi dinle ve doğru Türkçe anlamı seç.",
      [
        "Toplantı beş dakika ötelenirse haber verir misin?",
        "Dün toplantıyı iptal ettiler.",
        "Toplantı salonu kapalı.",
        "Herkes toplantıdan memnun.",
      ],
      0,
      {
        speakText:
          "Could you let me know if the meeting is delayed by five minutes?",
      },
    ),
  ],
  B2: (mc) => [
    mc(
      "lc-b2-1",
      "Cümleyi dinle ve doğru Türkçe anlamı seç.",
      [
        "Raporu göndermeden önce son bir kez gözden geçiririm.",
        "Raporu asla okumam.",
        "Rapor kayboldu.",
        "Raporu başkası yazdı.",
      ],
      0,
      {
        speakText:
          "I'll give the report one final proofread before sending it.",
      },
    ),
  ],
  C1: (mc) => [
    mc(
      "lc-c1-1",
      "Cümleyi dinle ve doğru Türkçe anlamı seç.",
      [
        "Öneriyi desteklerdim, ancak uygulama için daha fazla veriye ihtiyacımız var.",
        "Öneri tamamen reddedildi.",
        "Veri toplamaya gerek yok.",
        "Herkes öneriyi hemen onayladı.",
      ],
      0,
      {
        speakText:
          "I'd back the proposal, but we need more data before rolling it out.",
      },
    ),
  ],
  C2: (mc) => [
    mc(
      "lc-c2-1",
      "Cümleyi dinle ve doğru Türkçe anlamı seç.",
      [
        "Ne kadar ikna edici olursa olsun, kanıt yoksa iddiayı kabul etmeyiz.",
        "İddiayı hemen kabul ederiz.",
        "Kanıt hiç önemli değil.",
        "Konuşmacı kanıt sunmadı.",
      ],
      0,
      {
        speakText:
          "However persuasive it sounds, we won't accept the claim without evidence.",
      },
    ),
  ],
});
