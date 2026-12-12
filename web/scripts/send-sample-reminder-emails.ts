import { config } from "dotenv";
import { buildReminderEmail, sendMail } from "../lib/server/mail";

config({ path: ".env.local" });
config({ path: ".env" });

const SAMPLE_TO = "dilatolyesi2026@gmail.com";

async function main(): Promise<void> {
  const origin = (process.env.APP_URL ?? "http://localhost:3000").replace(
    /\/$/,
    "",
  );

  const quizEmail = buildReminderEmail({
    name: null,
    kind: "quiz_ready",
    actionUrl: `${origin}/vocabulary/word-notebook`,
    wordCount: 3,
  });

  await sendMail({ to: SAMPLE_TO, ...quizEmail });
  console.log(`Gönderildi (sınav hazır): ${SAMPLE_TO}`);

  const learnEmail = buildReminderEmail({
    name: null,
    kind: "learn_missed_day",
    actionUrl: `${origin}/vocabulary`,
  });

  await sendMail({ to: SAMPLE_TO, ...learnEmail });
  console.log(`Gönderildi (kelime seçilmedi): ${SAMPLE_TO}`);
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
