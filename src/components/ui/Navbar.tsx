import { useEffect, useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { CHAPTERS, PROFILE } from '../../data/portfolioData'
import { scrollCoordinator, useChapterUIState } from '../../store/scrollState'

export function Navbar() {
  const { activeChapter } = useChapterUIState()
  const progressBarRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    return scrollCoordinator.subscribeProgress((p) => {
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${Math.max(0.04, p)})`
      }
    })
  }, [])

  return (
    <>
      <header className="fixed top-4 left-1/2 z-50 flex w-[94%] max-w-6xl -translate-x-1/2 items-center justify-between rounded-full border-2 border-[#09090B] bg-white px-3 py-2 shadow-[4px_4px_0px_#09090B]">
        <button
          type="button"
          onClick={() => scrollCoordinator.scrollToChapter(0)}
          className="group flex items-center gap-2.5 pl-0.5 text-left focus:outline-none"
        >
          <span className="relative shrink-0">
            <img
              src="/soham.png"
              alt={PROFILE.name}
              className="h-10 w-10 rounded-full border-2 border-[#09090B] bg-[#EFF6FF] object-cover object-top ring-2 ring-[#2563EB] transition-transform duration-200 group-hover:scale-105"
            />
            <span
              title="Available for opportunities"
              className="absolute -right-0.5 -bottom-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[#09090B] bg-white"
            >
              <span className="absolute inline-flex h-2.5 w-2.5 animate-ping rounded-full bg-[#A3E635] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#A3E635]" />
            </span>
          </span>
          <div className="leading-tight">
            <div className="font-display text-base leading-[0.95] tracking-tight text-[#09090B] uppercase">
              {PROFILE.name}
            </div>
            <div className="font-sans text-[11px] font-bold text-[#09090B]/70">
              Data Science &bull; GenAI &bull; MBA
            </div>
          </div>
        </button>

        <nav
          aria-label="Chapter navigation"
          className="hidden items-center gap-0.5 rounded-full border-2 border-[#09090B] bg-[#EFF6FF] p-1 lg:flex"
        >
          {CHAPTERS.map((chapter) => {
            const isActive = activeChapter === chapter.index
            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => scrollCoordinator.scrollToChapter(chapter.index)}
                className={`relative z-10 rounded-full px-3 py-1.5 font-sans text-xs font-extrabold tracking-wider uppercase transition-colors ${
                  isActive
                    ? 'text-white'
                    : 'text-[#09090B] hover:bg-[#C7D2FE]/60'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="dock-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full border border-[#09090B] bg-[#2563EB]"
                  />
                )}
                {chapter.navLabel}
              </button>
            )
          })}
        </nav>

        <div className="flex items-center gap-2 pr-0.5">
          <button
            type="button"
            onClick={() => scrollCoordinator.scrollToChapter(6)}
            className="inline-flex items-center gap-1 rounded-full border-2 border-[#09090B] bg-white px-3.5 py-1.5 font-sans text-xs font-extrabold tracking-wider text-[#09090B] uppercase shadow-[3px_3px_0px_#09090B] transition duration-150 hover:-translate-y-0.5 hover:bg-[#38BDF8]"
          >
            <span>Work</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#2563EB]" />
          </button>

          <button
            type="button"
            onClick={() => scrollCoordinator.scrollToShowcaseSection('contact')}
            className="inline-flex items-center gap-1 rounded-full border-2 border-[#09090B] bg-[#A3E635] px-3.5 py-1.5 font-sans text-xs font-extrabold tracking-wider text-[#09090B] uppercase shadow-[3px_3px_0px_#09090B] transition duration-150 hover:-translate-y-0.5 hover:bg-[#2563EB] hover:text-white"
          >
            <span>Contact</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Direct GPU-transformed 3px Electric Cobalt -> Acid Lime scroll hairline */}
        <div className="pointer-events-none absolute right-6 bottom-0 left-6 h-[3px] overflow-hidden rounded-full bg-[#EFF6FF]">
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#2563EB] via-[#38BDF8] to-[#A3E635] will-change-transform"
            style={{ transform: 'scaleX(0.04)' }}
          />
        </div>
      </header>

      <nav
        aria-label="Mobile chapter navigation"
        className="fixed top-[78px] left-1/2 z-40 flex w-[94%] max-w-md -translate-x-1/2 items-center justify-between gap-0.5 rounded-full border-2 border-[#09090B] bg-white px-1.5 py-1 shadow-[3px_3px_0px_#09090B] lg:hidden"
      >
        {CHAPTERS.map((chapter) => {
          const isActive = activeChapter === chapter.index
          const shortLabel =
            chapter.index === 0
              ? 'Intro'
              : chapter.index === 6
                ? 'Work'
                : `0${chapter.index}`
          return (
            <button
              key={`mobile-${chapter.id}`}
              type="button"
              aria-current={isActive ? 'step' : undefined}
              onClick={() => scrollCoordinator.scrollToChapter(chapter.index)}
              className={`flex-1 rounded-full px-1.5 py-1 text-center font-sans text-[11px] font-extrabold tracking-wider uppercase transition-colors ${
                isActive
                  ? 'border border-[#09090B] bg-[#2563EB] text-white'
                  : 'text-[#09090B] hover:bg-[#EFF6FF]'
              }`}
            >
              <span className="sm:hidden">{shortLabel}</span>
              <span className="hidden sm:inline">{chapter.navLabel}</span>
            </button>
          )
        })}
      </nav>
    </>
  )
}
