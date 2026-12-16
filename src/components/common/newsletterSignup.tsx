"use client"

import { useActionState } from "react"

import {
  subscribe_to_newsletter,
  SubscribeToNewsletterState,
} from "@actions"

import { useLang } from "@hooks"

export function NewsletterSignup() {
  const lang = useLang()
  const [state, formAction, isPending] = useActionState<
    SubscribeToNewsletterState,
    FormData
  >(subscribe_to_newsletter, {})

  return (
    <form
      action={formAction}
      className="flex flex-col items-center gap-2"
    >
      <input type="hidden" name="lang" value={lang} />
      <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
        {lang === "pt"
          ? "Assine a newsletter"
          : "Subscribe to the newsletter"}
      </p>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <input
          type="email"
          name="email"
          required
          placeholder={
            lang === "pt"
              ? "seu@email.com"
              : "you@email.com"
          }
          className="rounded-lg border border-gray-300 bg-white px-3 py-1 text-sm text-slate-900 outline-none focus:border-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:border-slate-500"
        />
        <button
          type="submit"
          disabled={isPending}
          className="cursor-pointer rounded-lg bg-slate-100 px-3 py-1 text-sm ring-1 ring-slate-300 transition duration-300 hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-slate-800 dark:ring-slate-700 dark:hover:bg-slate-700"
        >
          {isPending
            ? lang === "pt"
              ? "Enviando..."
              : "Sending..."
            : lang === "pt"
              ? "Assinar"
              : "Subscribe"}
        </button>
      </div>
      {state.success && (
        <p className="text-xs text-slate-500 dark:text-slate-400">
          {lang === "pt"
            ? "Quase lá! Confirme sua inscrição pelo e-mail que acabamos de enviar."
            : "Almost there! Confirm your subscription via the email we just sent."}
        </p>
      )}
      {state.errorCode === "invalid_email" && (
        <p className="text-xs text-red-600 dark:text-red-400">
          {lang === "pt"
            ? "Digite um e-mail válido."
            : "Please enter a valid email."}
        </p>
      )}
      {state.errorCode === "server_error" && (
        <p className="text-xs text-red-600 dark:text-red-400">
          {lang === "pt"
            ? "Algo deu errado. Tente novamente mais tarde."
            : "Something went wrong. Please try again later."}
        </p>
      )}
    </form>
  )
}
