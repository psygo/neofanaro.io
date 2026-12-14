import { ArticleFromDb } from "@types"

// Importing specific files rather than the "@utils" barrel, since that
// barrel also re-exports the country picker, which pulls in
// country-flag-icons — a package that breaks when scripts/send-newsletter.ts
// is run directly through tsx/Node instead of Next's own bundler.
import { localizedText } from "@utils/localizedText"
import { SITE_URL } from "@utils/siteUrl"

import {
  resend,
  NEWSLETTER_FROM,
  NEWSLETTER_REPLY_TO,
} from "./resend"

function emailShell(bodyHtml: string): string {
  return `<!doctype html>
<html>
  <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #f8fafc; padding: 24px; color: #0f172a;">
    <div style="max-width: 560px; margin: 0 auto; background: #ffffff; border-radius: 12px; padding: 32px; border: 1px solid #e2e8f0;">
      ${bodyHtml}
    </div>
  </body>
</html>`
}

export async function sendConfirmationEmail(
  email: string,
  confirmToken: string,
  lang: string,
) {
  const confirmUrl = `${SITE_URL}/newsletter/confirm?token=${confirmToken}&lang=${lang}`

  const subject = localizedText(
    "Confirm your newsletter subscription",
    "Confirme sua inscrição na newsletter",
    lang,
  )

  const body = localizedText(
    `<p>Thanks for subscribing to the neofanaro.io newsletter!</p>
     <p>Click the link below to confirm your email:</p>
     <p><a href="${confirmUrl}" style="color:#2563eb;">Confirm subscription</a></p>
     <p>If you didn't sign up for this, you can safely ignore this email.</p>`,
    `<p>Obrigado por se inscrever na newsletter do neofanaro.io!</p>
     <p>Clique no link abaixo para confirmar seu e-mail:</p>
     <p><a href="${confirmUrl}" style="color:#2563eb;">Confirmar inscrição</a></p>
     <p>Se você não fez essa inscrição, pode ignorar este e-mail.</p>`,
    lang,
  )

  await resend.emails.send({
    from: NEWSLETTER_FROM,
    to: email,
    replyTo: NEWSLETTER_REPLY_TO,
    subject,
    html: emailShell(body),
  })
}

type IssueArticle = Pick<
  ArticleFromDb,
  | "path"
  | "titleEn"
  | "titlePt"
  | "descriptionEn"
  | "descriptionPt"
>

export async function sendIssueEmail(
  email: string,
  unsubscribeToken: string,
  lang: string,
  article: IssueArticle,
) {
  const articleUrl = `${SITE_URL}/articles/${article.path}${
    lang === "pt" ? `?lang=${lang}` : ""
  }`
  const unsubscribeUrl = `${SITE_URL}/newsletter/unsubscribe?token=${unsubscribeToken}&lang=${lang}`

  const title = localizedText(
    article.titleEn,
    article.titlePt,
    lang,
  )
  const description = localizedText(
    article.descriptionEn,
    article.descriptionPt,
    lang,
  )

  const readMore = localizedText(
    "Read the full article",
    "Ler o artigo completo",
    lang,
  )
  const footer = localizedText(
    `You're receiving this because you subscribed to the neofanaro.io newsletter. <a href="${unsubscribeUrl}" style="color:#64748b;">Unsubscribe</a>.`,
    `Você está recebendo isso porque se inscreveu na newsletter do neofanaro.io. <a href="${unsubscribeUrl}" style="color:#64748b;">Cancelar inscrição</a>.`,
    lang,
  )

  const body = `<h2 style="margin-top:0;">${title}</h2>
     <p>${description}</p>
     <p><a href="${articleUrl}" style="color:#2563eb;">${readMore}</a></p>
     <hr style="border:none;border-top:1px solid #e2e8f0;margin:24px 0;" />
     <p style="font-size:12px;color:#64748b;">${footer}</p>`

  await resend.emails.send({
    from: NEWSLETTER_FROM,
    to: email,
    replyTo: NEWSLETTER_REPLY_TO,
    subject: title,
    html: emailShell(body),
  })
}
