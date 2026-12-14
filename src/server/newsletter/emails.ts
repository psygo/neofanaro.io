import { ArticleWithComments } from "@types"

// Importing specific files rather than the "@utils" barrel, since that
// barrel also re-exports the country picker, which pulls in
// country-flag-icons — a package that breaks when scripts/send-newsletter.ts
// is run directly through tsx/Node instead of Next's own bundler.
import { localizedText } from "@utils/localizedText"
import { SITE_URL } from "@utils/siteUrl"

import { renderArticleContentHtml } from "./articleContentHtml"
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

export async function sendIssueEmail(
  email: string,
  unsubscribeToken: string,
  lang: string,
  article: ArticleWithComments,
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

  const readMore = localizedText(
    "Read the full article on neofanaro.io",
    "Ler o artigo completo no neofanaro.io",
    lang,
  )
  const footer = localizedText(
    `You're receiving this because you subscribed to the neofanaro.io newsletter. <a href="${unsubscribeUrl}" style="color:#64748b;">Unsubscribe</a>.`,
    `Você está recebendo isso porque se inscreveu na newsletter do neofanaro.io. <a href="${unsubscribeUrl}" style="color:#64748b;">Cancelar inscrição</a>.`,
    lang,
  )

  // Falls back to a short teaser linking out if the article's own
  // content couldn't be extracted/rendered for some reason (e.g. an
  // entry still marked "use client" can't be invoked as a function
  // from server code — Next treats it as an opaque client reference).
  let contentHtml: string | undefined
  try {
    contentHtml = await renderArticleContentHtml(
      article.path,
      article,
    )
  } catch (e) {
    console.error(
      `Failed to render "${article.path}"'s content for its newsletter email:`,
      e,
    )
  }
  contentHtml ??= `<p>${localizedText(
    article.descriptionEn,
    article.descriptionPt,
    lang,
  )}</p>`

  const body = `<h2 style="margin-top:0;">${title}</h2>
     ${contentHtml}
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
