import { Main } from "@components/common/main"

import { UnsubscribeSection } from "./unsubscribeSection"

type UnsubscribePageProps = {
  searchParams: Promise<{ token?: string; lang?: string }>
}

export default async function NewsletterUnsubscribePage({
  searchParams,
}: UnsubscribePageProps) {
  const { token, lang = "en" } = await searchParams

  return (
    <Main>
      <div className="flex flex-col items-center gap-4 py-12 text-center">
        <h1 className="text-2xl font-bold">Newsletter</h1>
        {token ? (
          <UnsubscribeSection token={token} lang={lang} />
        ) : (
          <p>
            {lang === "pt"
              ? "Link inválido."
              : "Invalid link."}
          </p>
        )}
      </div>
    </Main>
  )
}
