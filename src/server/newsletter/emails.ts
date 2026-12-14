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

// Every email leads with this masthead, logo on the left, so it reads
// as coming from the site even inside an inbox with no other branding.
function emailHeader(): string {
  // A table rather than flexbox's `gap`, which several email clients
  // (Outlook desktop among them) silently drop — the cell's width
  // below is what actually guarantees the spacing everywhere.
  return `<table role="presentation" style="margin-bottom:24px;border-collapse:collapse;">
     <tr>
       <td style="padding:0;">
         <img src="${SITE_URL}/logos/fanaro.io_64.png" width="28" height="28" alt="" style="display:block;" />
       </td>
       <td style="width:14px;padding:0;">&nbsp;</td>
       <td style="padding:0;">
         <a href="${SITE_URL}" style="font-size:16px;font-weight:700;color:#0f172a;text-decoration:none;">neofanaro.io</a>
       </td>
     </tr>
   </table>`
}

function emailShell(bodyHtml: string): string {
  return `<!doctype html>
<html>
  <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background: #f8fafc; padding: 24px; color: #0f172a;">
    <div style="max-width: 560px; margin: 0 auto; background: #ffffff; border-radius: 12px; padding: 32px; border: 1px solid #e2e8f0;">
      ${emailHeader()}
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

// Only what the email template actually reads — callers that have a
// full article at hand can pass it directly, but don't need to
// fabricate comments/series/currentPlayer just to satisfy this.
export type IssueArticle = Pick<
  ArticleFromDb,
  | "path"
  | "titleEn"
  | "titlePt"
  | "thumbnailSrc"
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

  // Full article content is made of interactive, "use client" pieces
  // (go diagrams, lightboxes, the page's own comment/signup widgets)
  // that can't be rendered outside the real page, so the email links
  // out to the article itself instead — just its thumbnail and
  // description as a teaser.
  //
  // Not a link: Gmail's "Show trimmed content" heuristic collapses the
  // title/thumbnail/description under a "..." toggle when the masthead
  // above them and this image both link out this close to the top —
  // it reads as a "view in browser" style quoted header. Only the
  // "read more" link below stays clickable, keeping link density near
  // the top low enough that Gmail stops treating it that way.
  const thumbnailHtml = article.thumbnailSrc
    ? `<img src="${article.thumbnailSrc.startsWith("http") ? article.thumbnailSrc : `${SITE_URL}${article.thumbnailSrc}`}" alt="" style="display:block;width:100%;max-height:260px;object-fit:cover;border-radius:8px;margin-bottom:16px;" />`
    : ""

  const body = `<h2 style="margin-top:0;">${title}</h2>
     ${thumbnailHtml}
     <p>${localizedText(article.descriptionEn, article.descriptionPt, lang)}</p>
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
