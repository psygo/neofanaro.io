import { SITE_URL } from "@utils/siteUrl"

import { emailShell } from "@server/email/shell"
import {
  resend,
  NEWSLETTER_FROM,
  NEWSLETTER_REPLY_TO,
} from "@server/newsletter/resend"

import { createDownloadToken } from "./downloadToken"

export type DigitalItem = {
  productId: number
  titleEn: string
}

export async function sendDigitalDownloadEmail(
  email: string,
  orderId: number,
  orderNumber: string,
  items: DigitalItem[],
) {
  const links = items
    .map((item) => {
      const token = createDownloadToken(
        orderId,
        item.productId,
      )
      const downloadUrl = `${SITE_URL}/api/store/download?token=${token}`
      return `<li style="margin-bottom:8px;"><a href="${downloadUrl}" style="color:#2563eb;">${item.titleEn}</a></li>`
    })
    .join("")

  const body = `<h2 style="margin-top:0;">Your order is ready</h2>
     <p>Thanks for your order (#${orderNumber})! Here ${items.length === 1 ? "is your download" : "are your downloads"}:</p>
     <ul style="padding-left:20px;">${links}</ul>
     <p style="font-size:12px;color:#64748b;">Each link works for 7 days. If it expires, just reply to this email.</p>`

  await resend.emails.send({
    from: NEWSLETTER_FROM,
    to: email,
    replyTo: NEWSLETTER_REPLY_TO,
    subject: "Your order is ready for download",
    html: emailShell(body),
  })
}
