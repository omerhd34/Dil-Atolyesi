import { BRAND_NAME } from "@/lib/brand";
import { getRequestLocale } from "@/lib/server/requestLocale";
import { serverT } from "@/lib/server/serverMessages";

export const BRAND_LOGO_CID = "brand-logo";

export function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export type TransactionalEmailSection = {
  heading: string;
  text: string;
  actionUrl: string;
  buttonLabel: string;
};

export type TransactionalEmailContent = {
  preheader?: string;
  eyebrow?: string;
  heading: string;
  greeting: string;
  paragraphs: string[];
  actionUrl?: string;
  buttonLabel?: string;
  linkFallback?: boolean;
  sections?: TransactionalEmailSection[];
  footerNotes: string[];
};

const COLORS = {
  pageBg: "#e4eaf3",
  cardBg: "#ffffff",
  cardBorder: "#d8e0ec",
  brand: "#273352",
  brandMuted: "#5c6b88",
  body: "#1a2234",
  muted: "#6b7a96",
  faint: "#95a3bd",
  accent: "#0284c7",
  accentHover: "#0369a1",
  accentSoft: "#e0f2fe",
  linkBoxBg: "#f4f7fb",
};

export function buildTransactionalEmailHtml(
  content: TransactionalEmailContent,
): string {
  const preheader = escapeHtml(
    content.preheader ??
      content.paragraphs[0]?.slice(0, 120) ??
      content.heading,
  );
  const eyebrow = content.eyebrow
    ? `<p style="margin:0 0 10px;font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:${COLORS.accent};">${escapeHtml(content.eyebrow)}</p>`
    : "";
  const greeting = escapeHtml(content.greeting);
  const heading = escapeHtml(content.heading);
  const paragraphs = content.paragraphs
    .map(
      (p) =>
        `<p style="margin:0 0 16px;font-size:16px;line-height:1.6;color:${COLORS.body};">${escapeHtml(p)}</p>`,
    )
    .join("");
  const actionUrl = escapeHtml(content.actionUrl ?? "");
  const buttonLabel = escapeHtml(content.buttonLabel ?? "");
  const footerNotes = content.footerNotes
    .map(
      (note) =>
        `<p style="margin:0 0 8px;font-size:12px;line-height:1.55;color:${COLORS.faint};">${escapeHtml(note)}</p>`,
    )
    .join("");

  const action =
    actionUrl && buttonLabel
      ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:8px 0 28px;">
                  <tr>
                    <td align="center">
                      <a href="${actionUrl}" style="display:inline-block;background:${COLORS.accent};color:#ffffff;text-decoration:none;font-weight:600;font-size:15px;line-height:1;padding:14px 28px;border-radius:12px;box-shadow:0 4px 14px rgba(2,132,199,0.35);">${buttonLabel}</a>
                    </td>
                  </tr>
                </table>`
      : "";
  const sections = (content.sections ?? [])
    .map(
      (section) =>
        `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 14px;background:${COLORS.linkBoxBg};border:1px solid ${COLORS.cardBorder};border-radius:14px;">
        <tr>
          <td style="padding:18px 20px;">
            <h2 style="margin:0 0 6px;font-size:17px;line-height:1.35;font-weight:700;color:${COLORS.brand};">${escapeHtml(section.heading)}</h2>
            <p style="margin:0 0 14px;font-size:14px;line-height:1.55;color:${COLORS.body};">${escapeHtml(section.text)}</p>
            <a href="${escapeHtml(section.actionUrl)}" style="display:inline-block;background:${COLORS.accent};color:#ffffff;text-decoration:none;font-weight:600;font-size:14px;line-height:1;padding:11px 20px;border-radius:10px;">${escapeHtml(section.buttonLabel)}</a>
          </td>
        </tr>
      </table>`,
    )
    .join("");

  const linkFallback = content.linkFallback
    ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 8px;background:${COLORS.linkBoxBg};border:1px solid ${COLORS.cardBorder};border-radius:12px;">
        <tr>
          <td style="padding:14px 16px;">
            <p style="margin:0 0 8px;font-size:12px;line-height:1.5;color:${COLORS.muted};">${serverT("mail.layout.linkFallback")}</p>
            <p style="margin:0;font-size:12px;line-height:1.5;word-break:break-all;"><a href="${actionUrl}" style="color:${COLORS.brand};text-decoration:underline;">${actionUrl}</a></p>
          </td>
        </tr>
      </table>`
    : "";

  return `<!DOCTYPE html>
<html lang="${getRequestLocale()}">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="color-scheme" content="light" />
    <title>${heading}</title>
  </head>
  <body style="margin:0;padding:0;background:${COLORS.pageBg};font-family:'Segoe UI',Roboto,Arial,Helvetica,sans-serif;color:${COLORS.body};-webkit-font-smoothing:antialiased;">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;mso-hide:all;">${preheader}</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${COLORS.pageBg};padding:40px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:${COLORS.cardBg};border:1px solid ${COLORS.cardBorder};border-radius:20px;overflow:hidden;">
            <tr>
              <td style="padding:0;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:linear-gradient(135deg,${COLORS.brand} 0%,#36486b 100%);">
                  <tr>
                    <td style="padding:22px 28px;">
                      <table role="presentation" cellpadding="0" cellspacing="0">
                        <tr>
                          <td style="width:40px;vertical-align:middle;">
                            <img src="cid:${BRAND_LOGO_CID}" width="36" height="36" alt="${escapeHtml(BRAND_NAME)}" style="display:block;width:36px;height:36px;border-radius:10px;object-fit:cover;border:1px solid rgba(255,255,255,0.25);" />
                          </td>
                          <td style="padding-left:12px;vertical-align:middle;">
                            <p style="margin:0;font-size:18px;font-weight:700;color:#f8fafc;letter-spacing:-0.02em;">${BRAND_NAME}</p>
                            <p style="margin:4px 0 0;font-size:12px;color:#c7d4ea;">${serverT("mail.layout.tagline")}</p>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:32px 28px 28px;">
                ${eyebrow}
                <h1 style="margin:0 0 18px;font-size:24px;line-height:1.25;font-weight:700;color:${COLORS.brand};letter-spacing:-0.02em;">${heading}</h1>
                <p style="margin:0 0 16px;font-size:16px;line-height:1.5;color:${COLORS.brandMuted};">${greeting}</p>
                ${paragraphs}
                ${sections}
                ${action}
                ${linkFallback}
              </td>
            </tr>
            <tr>
              <td style="padding:0 28px 28px;border-top:1px solid ${COLORS.cardBorder};">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding-top:20px;">
                  <tr>
                    <td>
                      ${footerNotes}
                      <p style="margin:12px 0 0;font-size:11px;line-height:1.5;color:${COLORS.faint};">© ${new Date().getFullYear()} ${BRAND_NAME}</p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}
