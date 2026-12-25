import {
  ContentSkeleton,
  Skeleton,
} from "@components/common/skeleton"

function HeroSkeleton() {
  return (
    <section
      role="status"
      className="home-skeleton glass:flex hidden min-h-[calc(100svh-7rem)] flex-wrap content-center items-center gap-14"
    >
      <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-6 max-[919px]:items-center">
        <Skeleton className="h-16 w-full max-w-md sm:h-20" />
        <div className="flex w-full max-w-140 flex-col gap-3 max-[919px]:items-center">
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-11/12" />
          <Skeleton className="h-5 w-2/3" />
        </div>
        <div className="flex flex-wrap gap-3">
          <Skeleton className="h-13 w-40 rounded-[14px]" />
          <Skeleton className="h-13 w-44 rounded-[14px]" />
        </div>
      </div>
      <Skeleton className="mx-auto aspect-5/7 w-full max-w-80 flex-[0_0_auto] rounded-2xl sm:w-80 xl:w-96 xl:max-w-96" />
      <span className="sr-only">Loading...</span>
    </section>
  )
}

export function HomeSkeleton() {
  return (
    <>
      <div className="glass:hidden">
        <ContentSkeleton />
      </div>
      <HeroSkeleton />
    </>
  )
}
