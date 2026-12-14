"use client"

import { useActionState } from "react"

import {
  unsubscribe_from_newsletter,
  UnsubscribeState,
} from "@actions"

type UnsubscribeSectionProps = {
  token: string
  lang: string
}

export function UnsubscribeSection({
  token,
  lang,
}: UnsubscribeSectionProps) {
  const [state, formAction, isPending] = useActionState<
    UnsubscribeState,
    FormData
  >(unsubscribe_from_newsletter, {})

  if (state.result === "unsubscribed") {
    return (
      <p>
        {lang === "pt"
          ? "Você foi removido da lista da newsletter."
          : "You've been unsubscribed from the newsletter."}
      </p>
    )
  }

  if (state.result === "invalid_token") {
    return (
      <p>
        {lang === "pt"
          ? "Esse link é inválido ou já foi usado."
          : "That link is invalid or has already been used."}
      </p>
    )
  }

  return (
    <form
      action={formAction}
      className="flex flex-col items-center gap-3"
    >
      <input type="hidden" name="token" value={token} />
      <p>
        {lang === "pt"
          ? "Tem certeza que deseja cancelar sua inscrição na newsletter?"
          : "Are you sure you want to unsubscribe from the newsletter?"}
      </p>
      <button
        type="submit"
        disabled={isPending}
        className="cursor-pointer rounded-lg bg-slate-100 px-4 py-2 text-sm ring-1 ring-slate-300 transition duration-300 hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-slate-800 dark:ring-slate-700 dark:hover:bg-slate-700"
      >
        {isPending
          ? lang === "pt"
            ? "Cancelando..."
            : "Unsubscribing..."
          : lang === "pt"
            ? "Cancelar inscrição"
            : "Unsubscribe"}
      </button>
    </form>
  )
}
