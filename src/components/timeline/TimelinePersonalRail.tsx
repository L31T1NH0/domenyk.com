import { PersonalTimeline } from "./PersonalTimeline"

export function TimelinePersonalRail({
  isAdmin,
}: {
  isAdmin: boolean
}) {
  return (
    <aside
      aria-label="Publicações de Domenyk"
      className="home-timeline-personal-rail hidden min-w-0 min-[84rem]:block min-[84rem]:self-stretch"
    >
      <div className="timeline-thread-scroll sticky top-4 max-h-[calc(100dvh-2rem)] w-full min-w-0 overflow-y-auto overscroll-y-contain pr-1">
        <div className="w-full min-w-0"><PersonalTimeline isAdmin={isAdmin} compact /></div>
      </div>
    </aside>
  )
}
