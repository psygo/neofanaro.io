import { Resend } from "resend"

// The constructor throws when no key is given, and this module gets
// pulled in by the footer on every page — fall back to a placeholder so
// a missing key only breaks an actual send (which is already handled by
// its caller), not the entire site.
export const resend = new Resend(
  process.env.RESEND_API_KEY ?? "re_missing_api_key",
)

// Needs a domain verified in Resend's dashboard before sending will work.
export const NEWSLETTER_FROM =
  process.env.NEWSLETTER_FROM_EMAIL ??
  "Philippe Fanaro <newsletter@neofanaro.io>"

// Replies to the newsletter's "from" address would otherwise bounce,
// since nothing is listening for mail sent to it.
export const NEWSLETTER_REPLY_TO =
  "philippefanaro@gmail.com"
