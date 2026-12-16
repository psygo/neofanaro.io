"use client"

import Link from "next/link"

import { containerOutline } from "@styles"

import { WithReactChildren } from "@types"

import { useLang } from "@hooks"

import {
  FanaroFacebook,
  FanaroInstagram,
  FanaroYouTube,
  FooterLogo,
  GoWithFanaroYouTube,
} from "@components/common/footer"

export function GoProfPresentationSection() {
  const lang = useLang()

  return (
    <div className="mx-auto flex max-w-140 flex-col gap-6">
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
        <div className="mx-auto mt-1 flex flex-wrap justify-center gap-2">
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
      </div>
      <div className="mt-0.5 flex flex-col gap-2 px-2">
        <div className="flex w-full flex-row gap-2">
          <PricePerHourCard />
          <PricePerPackCard />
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
        url={
          lang === "pt"
            ? "https://www.youtube.com/embed/7zpef07ei5U?list=PLLWr-AWriURE"
            : "https://www.youtube.com/embed/_gGw1FTUKSU"
        }
        title="Regras do Go"
      />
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
      {lang === "pt" ? (
        <ul className="ml-10 list-disc">
          <li>Partida educativa</li>
          <li>Revisão de partida</li>
          <li>Partida Interativa</li>
          <li>Aula de tsumego</li>
          <li>
            Jogar juntos contra um oponente do nível do
            aluno
          </li>
          <li>
            Aula sobre um tópico específico (joseki, fuseki,
            fim de jogo, etc.)
          </li>
        </ul>
      ) : (
        <ul className="ml-10 list-disc">
          <li>Teaching game</li>
          <li>Game review</li>
          <li>Interactive game</li>
          <li>Tsumego lesson</li>
          <li>
            Playing together against an opponent of similar
            rank
          </li>
          <li>
            Specific topic lecture (joseki, fuseki, endgame,
            etc.)
          </li>
        </ul>
      )}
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

function PricePerHourCard() {
  const lang = useLang()

  return (
    <PriceContainer href="/store/private-lesson-single">
      <p className="text-xl font-black">
        {lang === "pt" ? "R$ 75" : "US$ 18"}
      </p>
      <p className="text-gray-700 dark:text-slate-300">
        {lang === "pt" ? "por aula*" : "per lesson*"}
      </p>
    </PriceContainer>
  )
}

function PricePerPackCard() {
  const lang = useLang()

  return (
    <PriceContainer href="/store/private-lesson-pack">
      <p className="text-xl font-black">
        {lang === "pt" ? "R$ 275" : "US$ 65"}
      </p>
      <p className="text-gray-700 dark:text-slate-300">
        {lang === "pt"
          ? "pacote de 4 aulas*"
          : "4-lesson pack*"}
      </p>
    </PriceContainer>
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
}

export function CourseVideo({
  url,
  title,
}: CourseVideoProps) {
  return (
    <div className="aspect-video overflow-hidden rounded-2xl border border-slate-200 shadow-lg dark:border-slate-700">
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
