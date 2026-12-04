import path from "node:path";
import nodemailer from "nodemailer";
import { BRAND_ICON_SRC, BRAND_NAME } from "@/lib/brand";
import {
  BRAND_LOGO_CID,
  buildTransactionalEmailHtml,
} from "@/lib/server/mailLayout";
import { getMailEnv } from "@/lib/server/env";
import { serverT } from "@/lib/server/serverMessages";

function brandLogoAttachmentPath(): string {
  const relative = BRAND_ICON_SRC.replace(/^\//, "");
  return path.join(process.cwd(), "public", relative);
}

function mailGreeting(name: string | null): string {
  return name
    ? serverT("mail.greetingNamed", { name })
    : serverT("mail.greeting");
}

type SendMailInput = {
  to: string;
  subject: string;
  html: string;
  text: string;
};

export async function sendMail(input: SendMailInput): Promise<void> {
  const env = getMailEnv();

  const transporter = nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: env.SMTP_PORT,
    secure: env.SMTP_SECURE,
    auth: {
      user: env.SMTP_USER,
      pass: env.SMTP_PASS.replace(/\s/g, ""),
    },
  });

  await transporter.sendMail({
    from: env.SMTP_FROM,
    to: input.to,
    subject: input.subject,
    html: input.html,
    text: input.text,
    attachments: [
      {
        filename: "dilatolyesi-icon.png",
        path: brandLogoAttachmentPath(),
        cid: BRAND_LOGO_CID,
      },
    ],
  });
}

export function buildVerificationEmail(params: {
  name: string | null;
  verifyUrl: string;
}): { subject: string; html: string; text: string } {
  const greeting = mailGreeting(params.name);
  const subject = serverT("mail.verification.subject", { brand: BRAND_NAME });
  const text = [
    greeting,
    "",
    serverT("mail.verification.textIntro", { brand: BRAND_NAME }),
    params.verifyUrl,
    "",
    serverT("mail.verification.textNote"),
  ].join("\n");

  const html = buildTransactionalEmailHtml({
    preheader: serverT("mail.verification.preheader"),
    eyebrow: serverT("mail.verification.eyebrow"),
    heading: serverT("mail.verification.heading"),
    greeting,
    paragraphs: [serverT("mail.verification.paragraph")],
    actionUrl: params.verifyUrl,
    buttonLabel: serverT("mail.verification.button"),
    linkFallback: true,
    footerNotes: [
      serverT("mail.verification.footerExpiry"),
      serverT("mail.verification.footerIgnore"),
    ],
  });

  return { subject, html, text };
}

export type ReminderEmailKind = "quiz_ready" | "learn_missed_day";

export function buildReminderEmail(params: {
  name: string | null;
  kind: ReminderEmailKind;
  actionUrl: string;
  wordCount?: number;
}): { subject: string; html: string; text: string } {
  const greeting = mailGreeting(params.name);
  const settingsHint = serverT("mail.reminder.settingsHint");

  const isQuizReady = params.kind === "quiz_ready";
  const key = isQuizReady
    ? "mail.reminder.quizReady"
    : "mail.reminder.learnMissedDay";

  const subject = serverT(`${key}.subject`, { brand: BRAND_NAME });
  const heading = serverT(`${key}.heading`);
  const lead = isQuizReady
    ? serverT(`${key}.lead`, { count: params.wordCount ?? 1 })
    : serverT(`${key}.lead`);
  const buttonLabel = serverT(`${key}.button`);

  const text = [greeting, "", lead, params.actionUrl, "", settingsHint].join(
    "\n",
  );

  const html = buildTransactionalEmailHtml({
    preheader: lead,
    eyebrow: serverT(`${key}.eyebrow`),
    heading,
    greeting,
    paragraphs: [lead],
    actionUrl: params.actionUrl,
    buttonLabel,
    linkFallback: true,
    footerNotes: [settingsHint],
  });

  return { subject, html, text };
}

export function buildPasswordResetEmail(params: {
  name: string | null;
  resetUrl: string;
}): { subject: string; html: string; text: string } {
  const greeting = mailGreeting(params.name);
  const subject = serverT("mail.passwordReset.subject", { brand: BRAND_NAME });
  const text = [
    greeting,
    "",
    serverT("mail.passwordReset.textIntro", { brand: BRAND_NAME }),
    params.resetUrl,
    "",
    serverT("mail.passwordReset.textNote"),
  ].join("\n");

  const html = buildTransactionalEmailHtml({
    preheader: serverT("mail.passwordReset.preheader"),
    eyebrow: serverT("mail.passwordReset.eyebrow"),
    heading: serverT("mail.passwordReset.heading"),
    greeting,
    paragraphs: [serverT("mail.passwordReset.paragraph")],
    actionUrl: params.resetUrl,
    buttonLabel: serverT("mail.passwordReset.button"),
    linkFallback: true,
    footerNotes: [
      serverT("mail.passwordReset.footerExpiry"),
      serverT("mail.passwordReset.footerIgnore"),
    ],
  });

  return { subject, html, text };
}
