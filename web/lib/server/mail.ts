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

export type ReminderEmailKind =
  | "learn_missed_day"
  | "streak_at_risk"
  | "study_break"
  | "test_ready";

export type ReminderEmailItem = {
  kind: ReminderEmailKind;
  values: Record<string, number>;
};

const REMINDER_MESSAGE_KEYS: Record<ReminderEmailKind, string> = {
  learn_missed_day: "mail.reminder.learnMissedDay",
  streak_at_risk: "mail.reminder.streakAtRisk",
  study_break: "mail.reminder.studyBreak",
  test_ready: "mail.reminder.testReady",
};

export function buildReminderEmail(params: {
  name: string | null;
  items: ReadonlyArray<ReminderEmailItem & { actionUrl: string }>;
}): { subject: string; html: string; text: string } {
  const greeting = mailGreeting(params.name);
  const settingsHint = serverT("mail.reminder.settingsHint");
  const sections = params.items.map((item) => {
    const key = REMINDER_MESSAGE_KEYS[item.kind];
    return {
      eyebrow: serverT(`${key}.eyebrow`),
      heading: serverT(`${key}.heading`, item.values),
      text: serverT(`${key}.lead`, item.values),
      buttonLabel: serverT(`${key}.button`),
      actionUrl: item.actionUrl,
    };
  });

  const [first] = sections;
  if (sections.length === 1 && first) {
    return {
      subject: `${BRAND_NAME} — ${first.heading}`,
      text: [
        greeting,
        "",
        first.text,
        first.actionUrl,
        "",
        settingsHint,
      ].join("\n"),
      html: buildTransactionalEmailHtml({
        preheader: first.text,
        eyebrow: first.eyebrow,
        heading: first.heading,
        greeting,
        paragraphs: [first.text],
        actionUrl: first.actionUrl,
        buttonLabel: first.buttonLabel,
        linkFallback: true,
        footerNotes: [settingsHint],
      }),
    };
  }

  const heading = serverT("mail.reminder.combined.heading", {
    count: sections.length,
  });
  const lead = serverT("mail.reminder.combined.lead");

  return {
    subject: `${BRAND_NAME} — ${heading}`,
    text: [
      greeting,
      "",
      lead,
      "",
      ...sections.flatMap((section) => [
        section.heading,
        section.text,
        section.actionUrl,
        "",
      ]),
      settingsHint,
    ].join("\n"),
    html: buildTransactionalEmailHtml({
      preheader: sections.map((section) => section.heading).join(" "),
      eyebrow: serverT("mail.reminder.combined.eyebrow"),
      heading,
      greeting,
      paragraphs: [lead],
      sections,
      footerNotes: [settingsHint],
    }),
  };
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
