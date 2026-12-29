"use client"

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react"

import { WithReactChildren } from "@types"

import { update_article_card } from "@actions"

import {
  ARTICLE_CARD_COOKIE,
  articleCardCookieValue,
  articleFlatClass,
  saveThemeCookie,
} from "@utils"

type ArticleCardContextValue = {
  showCard: boolean
  toggleCard: () => void
}

const ArticleCardContext =
  createContext<ArticleCardContextValue>({
    showCard: true,
    toggleCard: () => {},
  })

type ArticleCardProviderProps = WithReactChildren & {
  initialShowCard: boolean
}

// Whether articles sit in their reading box. The layout resolves the
// initial value on the server (the player's setting, else the cookie)
// and puts the flat class on <html> itself, so there's no flash; a
// signed-in player's choice is also saved to their account.
export function ArticleCardProvider({
  initialShowCard,
  children,
}: ArticleCardProviderProps) {
  const [showCard, setShowCard] = useState(initialShowCard)

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- syncing from the server-resolved setting when the signed-in player changes
    setShowCard(initialShowCard)
  }, [initialShowCard])

  useEffect(() => {
    document.documentElement.classList.toggle(
      articleFlatClass,
      !showCard,
    )
  }, [showCard, initialShowCard])

  function toggleCard() {
    const next = !showCard
    setShowCard(next)
    saveThemeCookie(
      ARTICLE_CARD_COOKIE,
      articleCardCookieValue(next),
    )
    update_article_card(next)
  }

  return (
    <ArticleCardContext.Provider
      value={{ showCard, toggleCard }}
    >
      {children}
    </ArticleCardContext.Provider>
  )
}

export function useArticleCard(): ArticleCardContextValue {
  return useContext(ArticleCardContext)
}
