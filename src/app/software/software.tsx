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
import {
  GlassSectionHeader,
  GlassSectionLink,
} from "@components/glass/glassSectionHeader"

import {
  LocalizedString,
  SoftwareProject,
  projectStars,
  softwareProjectOrder,
  softwareProjects,
  softwareStack,
} from "./softwareProjects"

type SoftwareWorkSectionProps = {
  stars: SoftwareWorkGithubStars
  // Section number in the glass theme's home page sequence.
  index?: string
}

export function SoftwareWorkSection({
  stars,
  index,
}: SoftwareWorkSectionProps) {
  return (
    <>
      <section className="glass:hidden mx-auto flex flex-col gap-6">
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
            <GithubRepoCard
              project={softwareProjects.fic}
              stars={stars}
            />
            <GithubRepoCard
              project={softwareProjects.tecnicasDeGo}
              stars={stars}
            />
            <GithubRepoCard
              project={softwareProjects.youtubeKbdNav}
              stars={stars}
            />
            <Lang101 />
          </CpiSuspense>
        </div>
        <SoftwareCvButtons />
      </section>
      <CpiSuspense>
        <GlassProjectsSection stars={stars} index={index} />
      </CpiSuspense>
    </>
  )
}

function useLocalized() {
  const lang = useLang()
  return (text: LocalizedString) =>
    lang === "pt" ? text.pt : text.en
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
      {softwareStack.map((tech) => (
        <Link
          key={tech.name}
          target="_blank"
          rel="noreferrer noopener"
          href={tech.href}
          className={tech.className}
        >
          <Image
            loading="eager"
            src={tech.src}
            alt={tech.name}
            width={tech.size}
            height={tech.size}
            className="dark:invert"
          />
        </Link>
      ))}
    </div>
  )
}

// ---------------------------------------------------------
// Default theme: the stacked list

type ProjectCardProps = {
  project: SoftwareProject
}

function EmbedCard({
  project,
  frameClassName,
}: ProjectCardProps & { frameClassName: string }) {
  const localized = useLocalized()

  return (
    <Link
      href={project.href}
      target="_blank"
      rel="noreferrer noopener"
      className={`${containerOutline} bg-gray-0 flex flex-col gap-3 px-4.5 py-3 pb-4.5`}
    >
      <GithubRepoCardTitleAndDescription
        title={project.title}
        description={localized(project.description)}
      />
      <Tags tags={project.tags} />
      <iframe
        title={project.title}
        // Lazy, so it never loads while the glass theme hides
        // this list.
        loading="lazy"
        className={`w-full ${frameClassName}`}
        src={project.embedUrl}
      ></iframe>
    </Link>
  )
}

function Aquarifolio() {
  return (
    <EmbedCard
      project={softwareProjects.aquarifolio}
      frameClassName="h-60 rounded-xl sm:h-80"
    />
  )
}

function Magi() {
  return (
    <EmbedCard
      project={softwareProjects.magi}
      frameClassName="h-60 rounded-2xl sm:h-90"
    />
  )
}

// A logo-and-text row for projects that have a write-up on this
// site rather than a GitHub star count.
function ImageRowCard({
  project,
  logoSrc,
  wideLogo,
}: ProjectCardProps & {
  logoSrc: string
  // GerentIA's logo is wider than tall, so it's drawn at its own
  // size instead of filling the square slot.
  wideLogo?: boolean
}) {
  const localized = useLocalized()

  return (
    <Link
      href={project.href}
      target="_blank"
      rel="noreferrer noopener"
      className={`${containerOutline} bg-gray-0 flex w-full flex-row items-center gap-5 px-4.5 py-3`}
    >
      {wideLogo ? (
        <div className="hidden h-22.5 w-22.5 shrink-0 items-center justify-center sm:flex">
          <Image
            loading="eager"
            src={logoSrc}
            alt={project.title}
            width={65}
            height={50}
          />
        </div>
      ) : (
        <div className="relative hidden h-22.5 w-22.5 shrink-0 sm:block">
          <Image
            loading="eager"
            src={logoSrc}
            alt={project.title}
            fill
            sizes="90px"
            className="rounded-lg object-contain"
          />
        </div>
      )}
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <h3 className="text-md font-bold sm:text-lg">
            {project.title}
          </h3>
          <Image
            loading="eager"
            src={logoSrc}
            alt={`${project.title} Logo`}
            width={0}
            height={0}
            sizes="100vw"
            className={`h-6 w-6 object-contain sm:hidden ${wideLogo ? "" : "rounded"}`}
          />
        </div>
        <p className="-mt-2 text-sm text-slate-950 dark:text-slate-300">
          {localized(project.description)}
        </p>
        <Tags tags={project.tags} />
      </div>
    </Link>
  )
}

function Lang101() {
  const project = softwareProjects.lang101
  return (
    <ImageRowCard
      project={project}
      logoSrc={project.logo.src}
    />
  )
}

function WikipediaTimeline() {
  const project = softwareProjects.wikipediaTimeline
  return (
    <ImageRowCard
      project={project}
      logoSrc={project.logo.src}
    />
  )
}

function Gia() {
  const { resolvedTheme } = useTheme()
  const mounted = useIsClient()
  const project = softwareProjects.gerentia

  const logoSrc =
    mounted && resolvedTheme === "dark"
      ? project.logo.darkSrc
      : project.logo.src

  return (
    <ImageRowCard
      project={project}
      logoSrc={logoSrc}
      wideLogo
    />
  )
}

function GithubRepoCard({
  project,
  stars,
}: ProjectCardProps & { stars: SoftwareWorkGithubStars }) {
  const localized = useLocalized()
  const imageSrc = project.logo?.src ?? ""
  const imageClassName = project.logo?.className ?? ""
  const starCount = projectStars(project, stars)

  return (
    <Link
      href={project.href}
      target="_blank"
      rel="noreferrer noopener"
      className={`${containerOutline} bg-gray-0 flex w-full flex-row items-center gap-5 px-4.5 py-3`}
    >
      <Image
        loading="eager"
        src={imageSrc}
        alt="Github Repo"
        width={90}
        height={90}
        className={`hidden sm:block ${imageClassName}`}
      />
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-2">
          <h3 className="text-md font-bold sm:text-lg">
            {project.title}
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
          {localized(project.description)}
        </p>
        <div className="flex flex-col gap-2.5">
          <Tags tags={project.tags} />
          {starCount && (
            <GithubStars
              total={starCount.total}
              approximate={starCount.approximate}
            />
          )}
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
    <span className="glass:glass-chip glass:font-medium rounded-2xl border border-gray-300 bg-gray-100 px-2 py-0.5 text-xs font-semibold text-gray-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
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

// ---------------------------------------------------------
// Glass theme: the project grid

type GlassProjectsSectionProps = {
  stars: SoftwareWorkGithubStars
  index?: string
}

function GlassProjectsSection({
  stars,
  index,
}: GlassProjectsSectionProps) {
  const lang = useLang()

  return (
    <section className="glass:flex hidden flex-col gap-7">
      <GlassSectionHeader
        index={index}
        iconSrc="/nav/tie.svg"
        eyebrow={
          lang === "pt"
            ? "Programador full-stack"
            : "Full-stack developer"
        }
        title={
          lang === "pt"
            ? "Projetos selecionados"
            : "Selected projects"
        }
        action={
          <GlassSectionLink
            href="https://github.com/psygo"
            iconSrc="/footer/github_logo.svg"
          >
            {lang === "pt"
              ? "Tudo no GitHub →"
              : "All on GitHub →"}
          </GlassSectionLink>
        }
      />
      <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4">
        {softwareProjectOrder.map((id) => (
          <GlassProjectCard
            key={id}
            project={softwareProjects[id]}
            stars={stars}
          />
        ))}
      </div>
    </section>
  )
}

function GlassProjectCard({
  project,
  stars,
}: ProjectCardProps & { stars: SoftwareWorkGithubStars }) {
  const localized = useLocalized()
  const starCount = projectStars(project, stars)

  return (
    <Link
      href={project.href}
      target="_blank"
      rel="noreferrer noopener"
      className="glass-surface flex min-h-49 flex-col gap-3.5 rounded-[22px] p-5.5 text-(--glass-body) transition duration-300 hover:-translate-y-[3px] hover:border-(--glass-label) motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <div className="flex items-start justify-between">
        <GlassProjectTile project={project} />
        {starCount && (
          <span className="glass-chip inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs">
            <Image
              src="/software_work/star.svg"
              alt="GitHub stars"
              width={12}
              height={12}
            />
            {starCount.total}
            {starCount.approximate ? "+" : ""}
          </span>
        )}
      </div>
      <div>
        <h3 className="text-[19px] font-semibold text-(--glass-head)">
          {project.title}
        </h3>
        <p className="mt-1.5 text-sm leading-normal text-(--glass-muted)">
          {localized(project.description)}
        </p>
      </div>
      <p className="mt-auto text-xs text-(--glass-label)">
        {project.tags.join(" · ")}
      </p>
    </Link>
  )
}

function GlassProjectTile({ project }: ProjectCardProps) {
  const tile =
    "glass-surface flex h-13 w-13 shrink-0 items-center justify-center overflow-hidden rounded-[14px]"

  if (project.logo) {
    return (
      <span className={tile}>
        <Image
          src={project.logo.src}
          alt=""
          width={40}
          height={40}
          className={`h-10 w-10 object-contain ${project.logo.className ?? ""}`}
        />
      </span>
    )
  }

  return (
    <span
      className={`${tile} text-[15px] font-bold text-(--glass-head)`}
      style={{
        backgroundImage: `linear-gradient(color-mix(in srgb, ${project.monogram?.tint} 32%, transparent), transparent)`,
        fontFamily: "var(--font-space-grotesk)",
      }}
    >
      {project.monogram?.text}
    </span>
  )
}
