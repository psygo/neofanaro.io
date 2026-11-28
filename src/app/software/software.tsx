"use client"

import { useTheme } from "next-themes"

import Image from "next/image"
import Link from "next/link"

import type { SoftwareWorkGithubStars } from "@actions"

import { containerOutline } from "@styles"

import { useIsClient, useLang } from "@hooks"

import {
  FanaroLinkedIn,
  GithubLogo,
} from "@components/common/footer"
import { CpiSuspense } from "@components/common/cpiSuspense"

type SoftwareWorkSectionProps = {
  stars: SoftwareWorkGithubStars
}

export function SoftwareWorkSection({
  stars,
}: SoftwareWorkSectionProps) {
  return (
    <section className="mx-auto flex flex-col gap-6">
      <div className="flex flex-col gap-4 sm:gap-2">
        <h2 className="text-center text-2xl font-black sm:text-[21pt]">
          Full Stack Developer
        </h2>
        <SoftwareStackLogos />
      </div>
      <div className="flex w-full flex-col gap-4">
        <CpiSuspense>
          <Gia />
          <WikipediaTimeline />
          <Aquarifolio />
          <Magi />
          <Fic starTotal={stars.fic} />
          <TecnicasDeGo starTotal={stars.tecnicasDeGo} />
          <YouTubeKbdNav starTotal={stars.youtubeKbdNav} />
          <Lang101 />
        </CpiSuspense>
      </div>
      <SoftwareCvButtons />
    </section>
  )
}

function SoftwareCvButtons() {
  return (
    <div className="flex items-center justify-center gap-2.5">
      <GithubLogo />
      <FanaroLinkedIn />
    </div>
  )
}

function SoftwareStackLogos() {
  return (
    <div className="flex items-center justify-center gap-3">
      <Link
        target="_blank"
        rel="noreferrer noopener"
        href="https://react.dev/"
        className="-mr-0.5"
      >
        <Image
          loading="eager"
          src="/software_work/react.svg"
          alt="repo"
          width={40}
          height={40}
          className="dark:invert"
        />
      </Link>
      <Link
        target="_blank"
        rel="noreferrer noopener"
        href="https://www.typescriptlang.org/"
      >
        <Image
          loading="eager"
          src="/software_work/typescript.svg"
          alt="repo"
          width={40}
          height={40}
          className="dark:invert"
        />
      </Link>
      <Link
        target="_blank"
        rel="noreferrer noopener"
        href="https://nextjs.org/"
        className="mr-1.25 ml-1"
      >
        <Image
          loading="eager"
          src="/software_work/nextjs.svg"
          alt="repo"
          width={32}
          height={32}
          className="dark:invert"
        />
      </Link>
      <Link
        target="_blank"
        rel="noreferrer noopener"
        href="https://www.latex-project.org/"
      >
        <Image
          loading="eager"
          src="/software_work/tex.svg"
          alt="repo"
          width={40}
          height={40}
          className="dark:invert"
        />
      </Link>
    </div>
  )
}

type RepoCardProps = {
  starTotal: number | null
}

function Fic({ starTotal }: RepoCardProps) {
  const lang = useLang()

  return (
    <GithubRepoCard
      href="https://pub.dev/packages/fast_immutable_collections"
      imageSrc="/software_work/fic.svg"
      imageSize={90}
      title="Fast Immutable Collections"
      description={
        lang === "pt"
          ? "Estruturas de Dados Imutáveis em Dart"
          : "Immutable Data Structures for Dart"
      }
      tags={["dart", "flutter"]}
      starTotal={starTotal ?? 200}
      starsApproximate={starTotal === null}
    />
  )
}

function TecnicasDeGo({ starTotal }: RepoCardProps) {
  const lang = useLang()

  return (
    <GithubRepoCard
      href="https://github.com/psygo/tecnicas_de_go"
      imageSrc="/software_work/tecnicas_de_go_capa.svg"
      imageSize={90}
      imageClassName="rounded bg-white"
      title="Técnicas de Go"
      description={
        lang === "pt"
          ? "Um livro e um pacote LaTeX completo para desenhar diagramas vetoriais de Go (Baduk ou Weiqi)"
          : "A book and a complete LaTeX package for drawing Go (Baduk or Weiqi) vector diagrams"
      }
      tags={["latex", "svg"]}
      starTotal={starTotal ?? 20}
      starsApproximate={starTotal === null}
    />
  )
}

function YouTubeKbdNav({ starTotal }: RepoCardProps) {
  const lang = useLang()

  return (
    <GithubRepoCard
      href="https://github.com/FanaroEngineering/youtube_kbd_nav"
      imageSrc="/software_work/yt_kbd_nav.svg"
      imageSize={90}
      title="YouTube Kbd Nav"
      description={
        lang === "pt"
          ? "Uma extensão de navegador para controlar o YouTube inteiramente através do teclado."
          : "A browser extension for controlling YouTube entirely through the keyboard"
      }
      tags={["typescript", "browser"]}
      starTotal={starTotal ?? 20}
      starsApproximate={starTotal === null}
    />
  )
}

function Aquarifolio() {
  const lang = useLang()

  return (
    <Link
      href="https://aquarifolio.vercel.app/"
      target="_blank"
      rel="noreferrer noopener"
      className={`${containerOutline} bg-gray-0 flex flex-col gap-3 px-4.5 py-3 pb-4.5`}
    >
      <GithubRepoCardTitleAndDescription
        title="Aquarifolio"
        description={
          lang === "pt"
            ? "Uma apresentação 3D do meu trabalho"
            : "A 3D presentation of my work"
        }
      />
      <Tags tags={["react", "three.js", "next.js"]} />
      <iframe
        id="inlineFrameExample"
        title="Inline Frame Example"
        className="h-60 w-full rounded-xl sm:h-80"
        src="https://aquarifolio.vercel.app/"
      ></iframe>
    </Link>
  )
}

function Lang101() {
  const lang = useLang()

  return (
    <Link
      href="/articles/lang101"
      target="_blank"
      rel="noreferrer noopener"
      // className={`${containerOutline} bg-gray-0 flex flex-col gap-3 px-4.5 py-3 pb-4.5`}
      className={`${containerOutline} bg-gray-0 flex w-full flex-row items-center gap-5 px-4.5 py-3`}
    >
      <div className="relative hidden h-22.5 w-22.5 shrink-0 sm:block">
        <Image
          loading="eager"
          src="/software_work/lang101.png"
          alt="Github Repo"
          fill
          sizes="90px"
          className="rounded-lg object-contain"
        />
      </div>
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <h3 className="text-md font-bold sm:text-lg">
            Lang101
          </h3>
          <Image
            loading="eager"
            src="/software_work/lang101.png"
            alt="Github Repo Logo"
            width={0}
            height={0}
            sizes="100vw"
            className="h-6 w-6 rounded object-contain sm:hidden"
          />
        </div>
        <p className="-mt-2 text-sm text-slate-950 dark:text-slate-300">
          {lang === "pt"
            ? "Um aplicativo de aprendizado de línguas por flashcards e Elo"
            : "A language learning app with flashcards and Elo"}
        </p>
        <Tags
          tags={["react native", "app", "typescript", "ai"]}
        />
      </div>
    </Link>
    // <GithubRepoCard
    //   href="/articles/lang101"
    //   imageSrc="/software_work/lang101.png"
    //   imageSize={60}
    //   title="Lang101"
    //   description={
    //     lang === "pt"
    //       ? "Um aplicativo de aprendizado de línguas por flashcards e Elo"
    //       : "A language learning app with flashcards and Elo"
    //   }
    //   tags={["react native", "app", "typescript", "ai"]}
    //   starTotal={20}
    // />
  )
}

function WikipediaTimeline() {
  const lang = useLang()

  return (
    <Link
      href="/articles/wikipedia-timeline"
      target="_blank"
      rel="noreferrer noopener"
      className={`${containerOutline} bg-gray-0 flex w-full flex-row items-center gap-5 px-4.5 py-3`}
    >
      <div className="relative hidden h-22.5 w-22.5 shrink-0 sm:block">
        <Image
          loading="eager"
          src="/software_work/wikipedia_timeline.png"
          alt="Wikipedia Timeline"
          fill
          sizes="90px"
          className="rounded-lg object-contain"
        />
      </div>
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <h3 className="text-md font-bold sm:text-lg">
            Wikipedia Timeline
          </h3>
          <Image
            loading="eager"
            src="/software_work/wikipedia_timeline.png"
            alt="Wikipedia Timeline Logo"
            width={0}
            height={0}
            sizes="100vw"
            className="h-6 w-6 rounded object-contain sm:hidden"
          />
        </div>
        <p className="-mt-2 text-sm text-slate-950 dark:text-slate-300">
          {lang === "pt"
            ? "Um componente de linha do tempo para a Wikipédia"
            : "A Timeline Component for Wikipedia"}
        </p>
        <Tags
          tags={[
            "wikipedia",
            "lua",
            "ai",
            "web component",
            "react",
          ]}
        />
      </div>
    </Link>
  )
}

function Gia() {
  const lang = useLang()
  const { resolvedTheme } = useTheme()
  const mounted = useIsClient()

  const giaLogoSrc =
    mounted && resolvedTheme === "dark"
      ? "/articles/gerentia/gia_logo_pet_dark_512.png"
      : "/articles/gerentia/gia.svg"

  return (
    <Link
      href="/articles/gerentia"
      target="_blank"
      rel="noreferrer noopener"
      // className={`${containerOutline} bg-gray-0 flex flex-col gap-3 px-4.5 py-3 pb-4.5`}
      className={`${containerOutline} bg-gray-0 flex w-full flex-row items-center gap-5 px-4.5 py-3`}
    >
      <div className="hidden h-22.5 w-22.5 shrink-0 items-center justify-center sm:flex">
        <Image
          loading="eager"
          src={giaLogoSrc}
          alt="GerentIA"
          width={65}
          height={50}
        />
      </div>
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <h3 className="text-md font-bold sm:text-lg">
            GerentIA
          </h3>
          <Image
            loading="eager"
            src={giaLogoSrc}
            alt="GerentIA Logo"
            width={0}
            height={0}
            sizes="100vw"
            className="h-6 w-6 object-contain sm:hidden"
          />
        </div>
        <p className="-mt-2 text-sm text-slate-950 dark:text-slate-300">
          {lang === "pt"
            ? "IA + CRM + ERP"
            : "AI + CRM + ERP"}
        </p>
        <Tags tags={["ai", "react native", "app"]} />
      </div>
    </Link>
    // <GithubRepoCard
    //   href="/articles/gerentia"
    //   imageSrc="/articles/gerentia/gia.svg"
    //   imageSize={90}
    //   title="GerentIA"
    //   description={
    //     lang === "pt" ? "IA + CRM + ERP" : "AI + CRM + ERP"
    //   }
    //   tags={["ai", "crm", "erp"]}
    //   starTotal={200}
    // />
  )
}

function Magi() {
  const lang = useLang()

  return (
    <Link
      href="https://magi-phi.vercel.app/"
      target="_blank"
      rel="noreferrer noopener"
      className={`${containerOutline} bg-gray-0 flex flex-col gap-3 px-4.5 py-3 pb-4.5`}
    >
      <GithubRepoCardTitleAndDescription
        title="Magi"
        description={
          lang === "pt"
            ? "Uma exploração 2D da internet"
            : "A 2D exploration of the internet"
        }
      />
      <Tags tags={["react", "graph", "next.js", "sql"]} />
      <iframe
        id="inlineFrameExample"
        title="Inline Frame Example"
        className="h-60 w-full rounded-2xl sm:h-90"
        src="https://magi-phi.vercel.app/"
      ></iframe>
    </Link>
  )
}

type GithubRepoCardProps = {
  href: string
  imageSrc: string
  imageSize: number
  imageClassName?: string
  title: string
  description: string
  tags: string[]
  starTotal: number
  starsApproximate?: boolean
}

function GithubRepoCard({
  href,
  imageSrc,
  imageSize,
  imageClassName = "",
  title,
  description,
  tags,
  starTotal,
  starsApproximate = false,
}: GithubRepoCardProps) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      className={`${containerOutline} bg-gray-0 flex w-full flex-row items-center gap-5 px-4.5 py-3`}
    >
      <Image
        loading="eager"
        src={imageSrc}
        alt="Github Repo"
        width={imageSize}
        height={imageSize}
        className={`hidden sm:block ${imageClassName}`}
      />
      <div className="flex flex-col gap-3">
        {/* <GithubRepoCardTitleAndDescription
          title={title}
          description={description}
        /> */}
        <div className="flex items-center gap-2">
          <h3 className="text-md font-bold sm:text-lg">
            {title}
          </h3>
          <Image
            loading="eager"
            src={imageSrc}
            alt="Github Repo Logo"
            width={0}
            height={0}
            sizes="100vw"
            className={`h-6 w-6 object-contain sm:hidden ${imageClassName}`}
          />
        </div>
        <p className="-mt-2 text-sm text-slate-950 dark:text-slate-300">
          {description}
        </p>
        <div className="flex flex-col gap-2.5">
          <Tags tags={tags} />
          <GithubStars
            total={starTotal}
            approximate={starsApproximate}
          />
        </div>
      </div>
    </Link>
  )
}

type GithubStarsProps = {
  total: number
  approximate?: boolean
}

function GithubStars({
  total,
  approximate = false,
}: GithubStarsProps) {
  return (
    <div className="flex items-center gap-1">
      <Image
        loading="eager"
        src="/software_work/star.svg"
        alt="Github Stars Total"
        width={20}
        height={20}
        sizes="100vw"
        className="h-full"
      />
      <p className="font-semibold">
        {total}
        {approximate ? "+" : ""}
      </p>
    </div>
  )
}

type GithubRepoCardTitleAndDescriptionProps = {
  title: string
  description: string
}

function GithubRepoCardTitleAndDescription({
  title,
  description,
}: GithubRepoCardTitleAndDescriptionProps) {
  return (
    <>
      <h3 className="text-md font-bold sm:text-lg">
        {title}
      </h3>
      <p className="-mt-2 text-sm text-slate-950 dark:text-slate-300">
        {description}
      </p>
    </>
  )
}

type TagProps = {
  text: string
}

function Tag({ text }: TagProps) {
  return (
    <span className="rounded-2xl border border-gray-300 bg-gray-100 px-2 py-0.5 text-xs font-semibold text-gray-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
      {text}
    </span>
  )
}

type TagsProps = {
  tags: string[]
}

function Tags({ tags }: TagsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag, i) => (
        <Tag key={i} text={tag} />
      ))}
    </div>
  )
}
