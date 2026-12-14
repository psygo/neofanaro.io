import { SITE_URL } from "@utils/siteUrl"

// Shared by every transactional email (newsletter, store) so they all
// read as coming from the site, with the same masthead/card chrome.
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

export function emailShell(bodyHtml: string): string {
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
