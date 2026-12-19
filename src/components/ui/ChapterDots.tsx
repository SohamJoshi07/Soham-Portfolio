import { CHAPTERS } from '../../data/portfolioData'
import { scrollCoordinator, useChapterUIState } from '../../store/scrollState'

export function ChapterDots() {
  const { activeChapter } = useChapterUIState()

  return (
    <aside
      aria-label="Story chapter progress"
      className="fixed top-1/2 right-3 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 sm:flex md:right-5"
    >
      <div className="flex flex-col items-end gap-2.5 rounded-2xl border-2 border-[#09090B] bg-white px-2 py-3 shadow-[4px_4px_0px_#09090B]">
        {CHAPTERS.map((chapter) => {
          const isActive = activeChapter === chapter.index
          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => scrollCoordinator.scrollToChapter(chapter.index)}
              aria-label={`Jump to ${chapter.chapterLabel}: ${chapter.title}`}
              className="group relative flex items-center gap-2 focus:outline-none"
            >
              {/* Hover Tooltip */}
              <span className="pointer-events-none absolute right-6 translate-x-1 rounded-full border-2 border-[#09090B] bg-[#A3E635] px-3 py-1 font-sans text-xs font-extrabold tracking-wider whitespace-nowrap text-[#09090B] uppercase opacity-0 shadow-[3px_3px_0px_#09090B] transition-all duration-150 group-hover:translate-x-0 group-hover:opacity-100">
                <span className="mr-1.5 font-mono text-[10px] text-[#2563EB]">
                  {chapter.chapterNumber}
                </span>
                {chapter.navLabel}
              </span>

              {/* Dot / Active Pill */}
              <span
                className={`block rounded-full border border-[#09090B] transition-all duration-300 ${
                  isActive
                    ? 'h-6 w-2.5 bg-[#2563EB]'
                    : 'h-2.5 w-2.5 bg-[#EFF6FF] group-hover:scale-125 group-hover:bg-[#A3E635]'
                }`}
              />
            </button>
          )
        })}

        <div className="mt-1 border-t-2 border-[#09090B] pt-2 font-mono text-[10px] font-extrabold text-[#09090B]">
          0{activeChapter + 1}/07
        </div>
      </div>
    </aside>
  )
}
