import { confirm_subscription } from "@actions"

import { Main } from "@components/common/main"

type ConfirmPageProps = {
  searchParams: Promise<{ token?: string; lang?: string }>
}

export default async function NewsletterConfirmPage({
  searchParams,
}: ConfirmPageProps) {
  const { token, lang = "en" } = await searchParams

  const result = token
    ? await confirm_subscription(token)
    : "invalid_token"

  const message =
    result === "confirmed"
      ? lang === "pt"
        ? "Inscrição confirmada! Obrigado por assinar a newsletter."
        : "Subscription confirmed! Thanks for joining the newsletter."
      : result === "already_confirmed"
        ? lang === "pt"
          ? "Esse e-mail já estava confirmado."
          : "That email was already confirmed."
        : lang === "pt"
          ? "Link de confirmação inválido ou expirado."
          : "This confirmation link is invalid or expired."

  return (
    <Main>
      <div className="flex flex-col items-center gap-4 py-12 text-center">
        <h1 className="text-2xl font-bold">Newsletter</h1>
        <p>{message}</p>
      </div>
    </Main>
  )
}
