"use client"

import Link from "next/link"

import { containerOutline } from "@styles"

import { WithReactChildren } from "@types"

import { useLang } from "@hooks"

import { LangLink } from "@components/common/langLink"

import {
  FanaroFacebook,
  FanaroInstagram,
  FanaroYouTube,
  FooterLogo,
  GoWithFanaroYouTube,
} from "@components/common/footer"
import { GlassSectionHeader } from "@components/glass/glassSectionHeader"

// Shared by the default layout and the glass one.
const lessonTypes = {
  en: [
    "Teaching game",
    "Game review",
    "Interactive game",
    "Tsumego lesson",
    "Playing together against an opponent of similar rank",
    "Specific topic lecture (joseki, fuseki, endgame, etc.)",
  ],
  pt: [
    "Partida educativa",
    "Revisão de partida",
    "Partida Interativa",
    "Aula de tsumego",
    "Jogar juntos contra um oponente do nível do aluno",
    "Aula sobre um tópico específico (joseki, fuseki, fim de jogo, etc.)",
  ],
}

const lessonPrices = {
  single: {
    href: "/store/private-lesson-single",
    price: { en: "US$ 18", pt: "R$ 75" },
    label: { en: "per lesson*", pt: "por aula*" },
    glassLabel: { en: "Single lesson", pt: "Aula avulsa" },
  },
  pack: {
    href: "/store/private-lesson-pack",
    price: { en: "US$ 65", pt: "R$ 275" },
    label: {
      en: "4-lesson pack*",
      pt: "pacote de 4 aulas*",
    },
    glassLabel: {
      en: "4-lesson pack",
      pt: "Pacote de 4 aulas",
    },
  },
}

function courseVideoUrl(lang: string) {
  return lang === "pt"
    ? "https://www.youtube.com/embed/7zpef07ei5U?list=PLLWr-AWriURE"
    : "https://www.youtube.com/embed/_gGw1FTUKSU"
}

type GoProfPresentationSectionProps = {
  // Section number in the glass theme's home page sequence.
  index?: string
}

export function GoProfPresentationSection({
  index,
}: GoProfPresentationSectionProps) {
  return (
    <>
      <DefaultGoProfPresentation />
      <GlassGoProfPresentation index={index} />
    </>
  )
}

function DefaultGoProfPresentation() {
  const lang = useLang()

  return (
    <div className="glass:hidden mx-auto flex max-w-140 flex-col gap-6">
      <div className="flex flex-col gap-3">
        <h2 className="text-center text-3xl font-black">
          {lang === "pt" ? "Professor de Go" : "Go Teacher"}
        </h2>
        <div className="mx-auto flex max-w-110 flex-col gap-2 px-2">
          {lang === "pt" ? (
            <>
              <p className="text-center">
                Olá! Sou um jogador 6-7 dan Fox e, através
                dos meus livros e conteúdo no YouTube,
                procuro compartilhar o que sei deste jogo
                milenar e de infinita riqueza.
              </p>
              <p className="text-center">
                Caso você queira ter aulas, contate-me!
              </p>
            </>
          ) : (
            <>
              <p className="text-center">
                Hi! I&apos;m a Fox 6-7 dan player from
                Brazil and through my books and YouTube
                content, I try to share what I know about
                this ancient game of infinite richness.
              </p>

              <p className="text-center">
                If you would like to take lessons, contact
                me to get a free teaching game!
              </p>
            </>
          )}
        </div>
        <GoTeacherLinks className="mx-auto mt-1 justify-center" />
      </div>
      <div className="mt-0.5 flex flex-col gap-2 px-2">
        <div className="flex w-full flex-row gap-2">
          <PriceCard price={lessonPrices.single} />
          <PriceCard price={lessonPrices.pack} />
        </div>
        <div className="flex gap-1 px-3 text-sm text-gray-600 dark:text-slate-400">
          <span className="text-base">*</span>
          {lang === "pt" ? (
            <p>
              Para cada novo aluno, e para cada 4 aulas, eu
              também ofereço uma partida gratuita contra
              mim, com comentários breves no final.
            </p>
          ) : (
            <p>
              For every new student, and for every 4
              lessons, I also offer a free teaching game,
              with brief comments at the end.
            </p>
          )}
        </div>
        <LessonTypes />
      </div>
      <CourseVideo
        url={courseVideoUrl(lang)}
        title="Regras do Go"
      />
    </div>
  )
}

function GoTeacherLinks({
  className,
}: {
  className: string
}) {
  const lang = useLang()

  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      <FanaroInstagram />
      <FooterLogo
        src="/footer/book_2.svg"
        alt="Como Jogar Go - Uma Introdução Concisa"
        href="https://github.com/psygo/traducao_como_jogar_go"
        size={24}
        className="h-5 w-5 sm:h-6 sm:w-6 dark:invert"
      />
      {lang === "pt" ? (
        <FanaroYouTube />
      ) : (
        <GoWithFanaroYouTube />
      )}
      <FooterLogo
        src="/footer/book_1.svg"
        alt="Técnicas de Go"
        href="https://github.com/psygo/tecnicas_de_go/releases/tag/1.0"
        size={24}
        className="h-5 w-5 sm:h-6 sm:w-6 dark:invert"
      />
      <FanaroFacebook />
    </div>
  )
}

function LessonTypes() {
  const lang = useLang()

  return (
    <div className="mt-2 flex flex-col gap-2.5 px-3.5 text-sm text-gray-800 dark:text-slate-300">
      {lang === "pt" ? (
        <p>Os tipos de aula incluem, dentre outros:</p>
      ) : (
        <p>Lesson types include, among others:</p>
      )}
      <ul className="ml-10 list-disc">
        {lessonTypes[lang === "pt" ? "pt" : "en"].map(
          (lessonType) => (
            <li key={lessonType}>{lessonType}</li>
          ),
        )}
      </ul>
    </div>
  )
}

type PriceContainerProps = WithReactChildren & {
  href: string
}

function PriceContainer({
  children,
  href,
}: PriceContainerProps) {
  return (
    <Link
      href={href}
      className={`${containerOutline} flex w-full flex-col gap-0.5 bg-gray-50 shadow-sm transition hover:border-gray-400 dark:bg-slate-800 dark:hover:border-slate-500`}
    >
      {children}
    </Link>
  )
}

function PriceCard({
  price,
}: {
  price: (typeof lessonPrices)[keyof typeof lessonPrices]
}) {
  const lang = useLang() === "pt" ? "pt" : "en"

  return (
    <PriceContainer href={price.href}>
      <p className="text-xl font-black">
        {price.price[lang]}
      </p>
      <p className="text-gray-700 dark:text-slate-300">
        {price.label[lang]}
      </p>
    </PriceContainer>
  )
}

//----------------------------------------------------------
// Glass theme

function GlassGoProfPresentation({
  index,
}: GoProfPresentationSectionProps) {
  const lang = useLang() === "pt" ? "pt" : "en"

  return (
    <div className="glass:flex hidden flex-col gap-6">
      <section className="glass-surface flex flex-wrap gap-12 rounded-[32px] p-7 sm:p-12">
        <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-4.5">
          <GlassSectionHeader
            index={index}
            iconSrc="/nav/teacher.svg"
            eyebrow={
              lang === "pt"
                ? "Professor de Go"
                : "Go teacher"
            }
            title={
              lang === "pt"
                ? "Aulas com um 6–7 dan do Fox"
                : "Lessons with a Fox 6–7 dan"
            }
          />
          <p className="text-[17px] leading-relaxed text-(--glass-body)">
            {lang === "pt"
              ? "Através dos meus livros e conteúdo no YouTube, compartilho o que sei deste jogo milenar de infinita riqueza. Novos alunos ganham uma partida educativa gratuita, assim como cada pacote de 4 aulas."
              : "Through my books and YouTube content I share what I know about this ancient game of infinite richness. New students get a free teaching game, and so does every 4-lesson pack."}
          </p>
          <ul className="flex flex-wrap gap-2">
            {lessonTypes[lang].map((lessonType, i) => (
              <li
                key={lessonType}
                className="glass-chip inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs"
              >
                <span
                  aria-hidden="true"
                  className="size-2.5 shrink-0 rounded-full shadow-[inset_0_0_0_1px_rgba(127,127,127,.5)]"
                  style={{
                    background:
                      i % 2 ? "#f8fafc" : "#0b0f1a",
                  }}
                />
                {lessonType}
              </li>
            ))}
          </ul>
          <GoTeacherLinks className="mt-1" />
        </div>
        <div className="grid flex-[1_1_320px] grid-cols-2 content-center gap-3.5">
          <GlassPriceCard price={lessonPrices.single} />
          <GlassPriceCard
            price={lessonPrices.pack}
            highlighted
          />
          <a
            href="mailto:philippefanaro@gmail.com"
            className="glass-button col-span-2 flex items-center justify-center gap-2.5 rounded-2xl p-4 text-center font-semibold transition hover:opacity-90"
          >
            {lang === "pt"
              ? "Fale comigo para uma partida educativa grátis"
              : "Contact me for a free teaching game"}
          </a>
        </div>
        <CourseVideo
          url={courseVideoUrl(lang)}
          title="Regras do Go"
          className="glass:shadow-none w-full"
        />
      </section>
    </div>
  )
}

function GlassPriceCard({
  price,
  highlighted = false,
}: {
  price: (typeof lessonPrices)[keyof typeof lessonPrices]
  highlighted?: boolean
}) {
  const lang = useLang() === "pt" ? "pt" : "en"

  return (
    <LangLink
      href={price.href}
      className={`flex flex-col gap-2.5 rounded-[22px] border p-6 transition hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 ${
        highlighted
          ? "border-(--glass-hi-border) bg-(--glass-hi)"
          : "border-(--glass-chip-border) bg-(--glass-chip)"
      }`}
    >
      <span
        className={`text-sm ${highlighted ? "text-(--glass-label)" : "text-(--glass-muted)"}`}
      >
        {price.glassLabel[lang]}
      </span>
      <span
        className="text-3xl font-bold text-(--glass-head) sm:text-[40px]"
        style={{ fontFamily: "var(--font-space-grotesk)" }}
      >
        {price.price[lang]}
      </span>
    </LangLink>
  )
}

export function CourseSection() {
  const lang = useLang()
  return lang === "pt" ? (
    <section className="flex flex-col gap-4">
      <h2 className="text-center text-3xl font-bold">
        Cursos
      </h2>
      <div className="flex flex-col gap-8">
        <Course
          index={1}
          title="As Regras do Go"
          description="As regras. Descomplicadas."
          url="https://www.youtube.com/embed/MMR_3EZTTFw?list=PLMYMhzMuvitQAPXYv--bdqRJIJGwGMdMe"
        />
        <Course
          index={2}
          title="Curso de Go para Iniciantes"
          description="Um curso do zero que aborda as regras, fundamentos de abertura, táticas e a história do Go."
          url="https://www.youtube.com/embed/nIs6yKuL8ZE?list=PLMYMhzMuvitQAPXYv--bdqRJIJGwGMdMe"
        />
        <Course
          index={3}
          title="Abertura do Zero | Volume 1"
          description="Um curso do zero que aborda os princípios básicos da abertura do Go, além de movimentos de canto, josekis básicos e algumas das aberturas mais famosas."
          url="https://www.youtube.com/embed/7zpef07ei5U?list=PLLWr-AWriURE"
        />
        <div className="my-1 border-t border-slate-200 dark:border-slate-800" />
      </div>
    </section>
  ) : (
    <></>
  )
}

//----------------------------------------------------------
// Course

type CourseProps = {
  index: number
  title: string
  description: string
  url: string
}

function Course({
  index,
  title,
  description,
  url,
}: CourseProps) {
  return (
    <div className="flex flex-col gap-6">
      <CourseNumber index={index} />
      <CourseTitleAndDescription
        title={title}
        description={description}
      />
      <CourseVideo url={url} title={title} />
    </div>
  )
}

type CourseVideoProps = {
  url: string
  title: string
  className?: string
}

export function CourseVideo({
  url,
  title,
  className = "",
}: CourseVideoProps) {
  return (
    <div
      className={`glass:rounded-[22px] aspect-video overflow-hidden rounded-2xl border border-slate-200 shadow-lg dark:border-slate-700 ${className}`}
    >
      <iframe
        className="h-full w-full"
        src={url}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  )
}

type CourseNumberProps = {
  index: number
}

function CourseNumber({ index }: CourseNumberProps) {
  return (
    <div className="flex items-center gap-4">
      <div className="flex-1 border-t border-slate-200 dark:border-slate-700" />
      <span className="rounded-full bg-white px-4 py-1 text-sm font-semibold text-slate-950 shadow-sm md:text-lg dark:bg-slate-800 dark:text-white">
        {index}
      </span>
      <div className="flex-1 border-t border-slate-200 dark:border-slate-700" />
    </div>
  )
}

type CourseTitleAndDescriptionProps = {
  title: string
  description: string
}

function CourseTitleAndDescription({
  title,
  description,
}: CourseTitleAndDescriptionProps) {
  return (
    <div className="flex flex-col gap-2">
      <h1 className="text-4xl font-bold">{title}</h1>
      <p className="max-w-3xl text-lg text-slate-600 dark:text-slate-400">
        {description}
      </p>
    </div>
  )
}

//----------------------------------------------------------
