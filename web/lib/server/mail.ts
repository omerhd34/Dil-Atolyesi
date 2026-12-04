import path from "node:path";
import nodemailer from "nodemailer";
import { BRAND_ICON_SRC, BRAND_NAME } from "@/lib/brand";
import {
  BRAND_LOGO_CID,
  buildTransactionalEmailHtml,
} from "@/lib/server/mailLayout";
import { getMailEnv } from "@/lib/server/env";

function brandLogoAttachmentPath(): string {
  const relative = BRAND_ICON_SRC.replace(/^\//, "");
  return path.join(process.cwd(), "public", relative);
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
  const greeting = params.name ? `Merhaba ${params.name},` : "Merhaba,";
  const subject = `${BRAND_NAME} — Hesabını doğrula`;
  const text = [
    greeting,
    "",
    `${BRAND_NAME} hesabını etkinleştirmek için aşağıdaki bağlantıya tıkla. Hesabın açılacak ve otomatik giriş yapılacak:`,
    params.verifyUrl,
    "",
    "Bu bağlantı 24 saat geçerlidir. Sen kayıt olmadıysan bu e-postayı yok sayabilirsin.",
  ].join("\n");

  const html = buildTransactionalEmailHtml({
    preheader: "Hesabını etkinleştirmek için doğrulama bağlantısına tıkla.",
    eyebrow: "Hesap doğrulama",
    heading: "Hesabını doğrula",
    greeting,
    paragraphs: [
      "Kayıt işlemini tamamlamak için aşağıdaki butona tıkla. Hesabın etkinleşecek ve otomatik olarak giriş yapacaksın.",
    ],
    actionUrl: params.verifyUrl,
    buttonLabel: "Hesabı etkinleştir",
    linkFallback: true,
    footerNotes: [
      "Bu bağlantı 24 saat geçerlidir.",
      "Sen kayıt olmadıysan bu e-postayı yok sayabilirsin.",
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
  const greeting = params.name ? `Merhaba ${params.name},` : "Merhaba,";
  const settingsHint = "Bildirim ayarlarını hesap ayarlarından kapatabilirsin.";

  if (params.kind === "quiz_ready") {
    const count = params.wordCount ?? 1;
    const subject = `${BRAND_NAME} — Süre doldu, sınav hazır`;
    const heading = "Süre doldu, sınav hazır";
    const lead = `${count} kelimenin çalışma süresi bitti. Sınava girebilirsin.`;
    const buttonLabel = "Sınava git";

    const text = [greeting, "", lead, params.actionUrl, "", settingsHint].join(
      "\n",
    );

    const html = buildTransactionalEmailHtml({
      preheader: lead,
      eyebrow: "Kelime sınavı",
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

  const subject = `${BRAND_NAME} — Bir gündür kelime seçilmedi.`;
  const heading = "Bir gündür kelime seçilmedi.";
  const lead =
    "Yeni kelime seçmeden bir gün geçti. Çalışmaya devam etmek için kelime seç.";
  const buttonLabel = "Kelime seç";

  const text = [greeting, "", lead, params.actionUrl, "", settingsHint].join(
    "\n",
  );

  const html = buildTransactionalEmailHtml({
    preheader: lead,
    eyebrow: "Öğrenme hatırlatması",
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
  const greeting = params.name ? `Merhaba ${params.name},` : "Merhaba,";
  const subject = `${BRAND_NAME} — Şifre sıfırlama bağlantısı`;
  const text = [
    greeting,
    "",
    `${BRAND_NAME} hesabının şifresini sıfırlamak için aşağıdaki bağlantıya tıkla:`,
    params.resetUrl,
    "",
    "Bu bağlantı 1 saat geçerlidir. Şifre sıfırlama talebinde bulunmadıysan bu e-postayı yok sayabilirsin.",
  ].join("\n");

  const html = buildTransactionalEmailHtml({
    preheader: "Şifreni sıfırlamak için bağlantıya tıkla.",
    eyebrow: "Güvenlik",
    heading: "Şifreni sıfırla",
    greeting,
    paragraphs: [
      "Hesabın için şifre sıfırlama talebi aldık. Yeni şifreni belirlemek için aşağıdaki butona tıkla.",
    ],
    actionUrl: params.resetUrl,
    buttonLabel: "Şifremi sıfırla",
    linkFallback: true,
    footerNotes: [
      "Bu bağlantı 1 saat geçerlidir.",
      "Şifre sıfırlama talebinde bulunmadıysan bu e-postayı yok sayabilirsin.",
    ],
  });

  return { subject, html, text };
}
