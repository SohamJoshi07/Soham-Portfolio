import {
  useEffect,
  useRef,
  type MouseEvent as ReactMouseEvent,
  type TouchEvent,
  type WheelEvent,
} from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion'
import {
  ArrowDown,
  ArrowUpRight,
  Mail,
} from 'lucide-react'
import { CHAPTERS, PROFILE, type ChapterData } from '../../data/portfolioData'
import { scrollCoordinator, useChapterUIState } from '../../store/scrollState'
import { ShowcasePage } from './ShowcasePage'
import { GithubIcon, LinkedinIcon } from './SocialIcons'

const NEO_ACCENTS = [
  { bg: 'bg-[#2563EB]', text: 'text-white', subText: 'text-blue-100' }, // 0: Electric Cobalt
  { bg: 'bg-[#A3E635]', text: 'text-[#09090B]', subText: 'text-[#09090B]/85' }, // 1: Acid Lime
  { bg: 'bg-[#38BDF8]', text: 'text-[#09090B]', subText: 'text-[#09090B]/85' }, // 2: Sky Cyan
  { bg: 'bg-[#C7D2FE]', text: 'text-[#09090B]', subText: 'text-[#09090B]/85' }, // 3: Soft Periwinkle
  { bg: 'bg-[#FEF08A]', text: 'text-[#09090B]', subText: 'text-[#09090B]/85' }, // 4: Warm Butter
] as const

function getCardVariants(alignment: ChapterData['alignment'], direction: 1 | -1) {
  const xOffset = alignment === 'left' ? -36 : alignment === 'right' ? 36 : 0
  const yEnter = direction > 0 ? 22 : -22
  const yExit = direction > 0 ? -24 : 24

  return {
    hidden: {
      opacity: 0,
      x: xOffset,
      y: yEnter,
      scale: 0.96,
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.44,
        ease: [0.22, 1, 0.36, 1] as const,
        staggerChildren: 0.06,
        delayChildren: 0.05,
      },
    },
    exit: {
      opacity: 0,
      x: xOffset * 0.7,
      y: yExit,
      scale: 0.96,
      transition: {
        duration: 0.24,
        ease: [0.4, 0, 1, 1] as const,
      },
    },
  }
}

const textItemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.34, ease: [0.22, 1, 0.36, 1] as const },
  },
}

function HeroSplitSection({ direction }: { direction: 1 | -1 }) {
  const touchYRef = useRef<number | null>(null)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const smoothX = useSpring(mouseX, { stiffness: 135, damping: 22, mass: 0.6 })
  const smoothY = useSpring(mouseY, { stiffness: 135, damping: 22, mass: 0.6 })

  const portraitX = useTransform(smoothX, [-1, 1], [-10, 10])
  const portraitY = useTransform(smoothY, [-1, 1], [-6, 6])

  const handleMouseMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1
    mouseX.set(nx)
    mouseY.set(ny)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  const handleWheel = (e: WheelEvent<HTMLDivElement>) => {
    const el = e.currentTarget
    const hasInnerScroll = el.scrollHeight > el.clientHeight + 2
    if (!hasInnerScroll) {
      scrollCoordinator.nudgeScroll(e.deltaY)
      return
    }
    const atTop = el.scrollTop <= 1 && e.deltaY < 0
    const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 1 && e.deltaY > 0
    if (atTop || atBottom) {
      scrollCoordinator.nudgeScroll(e.deltaY)
    }
  }

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchYRef.current = e.touches[0]?.clientY ?? null
  }

  const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    const currentY = e.touches[0]?.clientY
    if (currentY !== undefined && touchYRef.current !== null) {
      const deltaY = touchYRef.current - currentY
      touchYRef.current = currentY
      scrollCoordinator.nudgeScroll(deltaY * 1.4)
    }
  }

  return (
    <motion.div
      variants={getCardVariants('center', direction)}
      initial="hidden"
      animate="visible"
      exit="exit"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="mx-auto flex h-full w-full max-w-7xl items-center px-8 pt-24 pb-6 pr-16 lg:pr-20"
    >
      <div className="grid w-full grid-cols-12 items-center gap-8">
        {/* LEFT COLUMN (col-span-7): Bold Electric Cobalt Neo-Brutalist Hero Card */}
        <motion.div
          onWheel={handleWheel}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          variants={textItemVariants}
          className="pointer-events-auto col-span-12 flex flex-col justify-between rounded-3xl border-2 border-[#09090B] bg-[#2563EB] p-8 text-white shadow-[8px_8px_0px_#09090B] will-change-transform md:col-span-7 xl:p-10"
        >
          <div>
            {/* Top Acid Lime Pill */}
            <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#09090B] bg-[#A3E635] px-3.5 py-1 font-sans text-xs font-extrabold tracking-wider text-[#09090B] uppercase shadow-[2px_2px_0px_#09090B]">
              <span className="h-2 w-2 rounded-full bg-[#09090B]" />
              BBA &bull; DATA SCIENCE &amp; GENAI &bull; DAVV MBA(CM)
            </div>

            {/* Oversized Condensed SOHAM JOSHI Headline + DATA & AI Acid Lime Tag */}
            <div className="mt-5 flex flex-wrap items-end gap-4">
              <h1 className="font-display text-6xl leading-[0.95] tracking-tight text-white uppercase drop-shadow-[4px_4px_0px_#09090B] xl:text-7xl">
                SOHAM JOSHI
              </h1>
              <span className="mb-1 inline-flex items-center rounded-full border-2 border-[#09090B] bg-[#A3E635] px-4 py-1 font-display text-2xl leading-[0.95] tracking-tight text-[#09090B] uppercase shadow-[3px_3px_0px_#09090B]">
                DATA &amp; AI
              </span>
            </div>

            {/* Crisp White Subheadline & Role Strip */}
            <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed font-medium text-white/95 xl:text-[17px]">
              {PROFILE.subheadline}
            </p>

            <p className="mt-3 font-sans text-xs font-extrabold tracking-wider text-[#FEF08A] uppercase">
              Data Scientist &bull; Data Analyst &bull; GenAI Associate &bull; Business &amp; Strategy Analyst
            </p>
          </div>

          {/* Primary CTA Row + Single Neat Horizontal Contact Row */}
          <div className="mt-7 space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollCoordinator.scrollToChapter(6)}
                className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#09090B] bg-[#A3E635] px-6 py-3 font-sans text-xs font-extrabold tracking-wider text-[#09090B] uppercase shadow-[3px_3px_0px_#09090B] transition hover:-translate-y-0.5 hover:bg-[#FEF08A]"
              >
                VIEW WORK
                <ArrowUpRight className="h-4 w-4 text-[#09090B]" />
              </button>

              <button
                type="button"
                onClick={() => scrollCoordinator.scrollToChapter(1)}
                className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#09090B] bg-white px-5 py-3 font-sans text-xs font-extrabold tracking-wider text-[#09090B] uppercase shadow-[3px_3px_0px_#09090B] transition hover:-translate-y-0.5 hover:bg-[#EFF6FF]"
              >
                READ STORY
                <ArrowDown className="h-3.5 w-3.5 text-[#2563EB]" />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 border-t-2 border-white/25 pt-4">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#09090B] bg-white px-3.5 py-1.5 font-sans text-xs font-extrabold text-[#09090B] shadow-[3px_3px_0px_#09090B] transition hover:-translate-y-0.5 hover:bg-[#A3E635]"
              >
                <Mail className="h-3.5 w-3.5 text-[#2563EB]" />
                {PROFILE.email}
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#09090B] bg-white px-3.5 py-1.5 font-sans text-xs font-extrabold tracking-wider text-[#09090B] uppercase shadow-[3px_3px_0px_#09090B] transition hover:-translate-y-0.5 hover:bg-[#38BDF8]"
              >
                <GithubIcon className="h-3.5 w-3.5" />
                GITHUB
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#09090B] bg-white px-3.5 py-1.5 font-sans text-xs font-extrabold tracking-wider text-[#09090B] uppercase shadow-[3px_3px_0px_#09090B] transition hover:-translate-y-0.5 hover:bg-[#C7D2FE]"
              >
                <LinkedinIcon className="h-3.5 w-3.5 text-[#2563EB]" />
                LINKEDIN
              </a>
            </div>
          </div>
        </motion.div>

        {/* RIGHT COLUMN (col-span-5): Acid Lime Pop-Out Profile Card + Horizontal Bento Metric Strip */}
        <motion.div
          variants={textItemVariants}
          className="pointer-events-none col-span-12 flex flex-col items-center justify-center gap-5 md:col-span-5"
        >
          {/* Centered Soft Periwinkle Pop-Out Profile Card */}
          <motion.div
            style={{ x: portraitX, y: portraitY }}
            className="pointer-events-auto relative w-[290px] overflow-visible rounded-3xl border-2 border-[#09090B] bg-[#C7D2FE] shadow-[8px_8px_0px_#09090B] will-change-transform xl:w-[320px]"
          >
            {/* Subtle Architectural Dot-Grid Backdrop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[22px] opacity-25"
              style={{
                backgroundImage: 'radial-gradient(#09090B 1.25px, transparent 1.25px)',
                backgroundSize: '14px 14px',
              }}
            />

            {/* White Top Window Bar */}
            <div className="relative z-10 flex items-center justify-between gap-2 rounded-t-[22px] border-b-2 border-[#09090B] bg-white px-3.5 py-2">
              <div className="flex shrink-0 items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#09090B]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#2563EB]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#A3E635] ring-1 ring-[#09090B]" />
              </div>
              <span className="ml-auto text-right font-mono text-[9px] font-extrabold tracking-wider text-[#09090B] uppercase">
                INDORE, IN &bull; DATA &amp; AI
              </span>
            </div>

            {/* Portrait anchored bottom, crossing cleanly at window border without touching header text */}
            <div className="relative z-20 flex h-[325px] items-end justify-center overflow-visible rounded-b-[22px] xl:h-[365px]">
              <img
                src="/soham.png"
                alt="Soham Joshi — Data Science, GenAI & MBA"
                className="relative z-20 h-[330px] w-auto max-w-none rounded-b-[22px] object-contain object-bottom [filter:drop-shadow(0_0_2px_#09090B)_drop-shadow(0_14px_18px_rgba(9,9,11,0.22))] select-none xl:h-[370px]"
              />
            </div>

            {/* Bottom-Left Floating White Pill */}
            <div className="absolute -bottom-3 -left-3 z-30 rounded-full border-2 border-[#09090B] bg-white px-3.5 py-1 font-sans text-[10px] font-extrabold tracking-wider whitespace-nowrap text-[#09090B] uppercase shadow-[3px_3px_0px_#09090B]">
              BBA &rarr; DATA &amp; AI &rarr; DAVV MBA
            </div>
          </motion.div>

          {/* Horizontal Bento Metric Strip */}
          <div
            onWheel={handleWheel}
            className="pointer-events-auto grid w-full max-w-[400px] grid-cols-3 divide-x-2 divide-[#09090B] rounded-2xl border-2 border-[#09090B] bg-white text-center shadow-[4px_4px_0px_#09090B]"
          >
            <div className="px-2.5 py-3">
              <div className="font-display text-2xl leading-[0.95] tracking-tight text-[#2563EB] uppercase">
                1.1M+
              </div>
              <div className="mt-1 font-sans text-[10px] font-extrabold tracking-wider text-[#09090B] uppercase">
                Data Points
              </div>
            </div>
            <div className="px-2.5 py-3">
              <div className="font-display text-2xl leading-[0.95] tracking-tight text-[#09090B] uppercase">
                5
              </div>
              <div className="mt-1 font-sans text-[10px] font-extrabold tracking-wider text-[#09090B] uppercase">
                End-to-End ML Apps
              </div>
            </div>
            <div className="px-2.5 py-3">
              <div className="font-display text-2xl leading-[0.95] tracking-tight text-[#2563EB] uppercase">
                12
              </div>
              <div className="mt-1 font-sans text-[10px] font-extrabold tracking-wider text-[#09090B] uppercase">
                Certifications
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}

function StoryChapterCard({
  chapter,
  direction,
}: {
  chapter: ChapterData
  direction: 1 | -1
}) {
  const accent = NEO_ACCENTS[(chapter.index - 1) % NEO_ACCENTS.length] ?? NEO_ACCENTS[0]
  const touchYRef = useRef<number | null>(null)

  const handleWheel = (e: WheelEvent<HTMLDivElement>) => {
    const el = e.currentTarget
    const hasInnerScroll = el.scrollHeight > el.clientHeight + 2
    if (!hasInnerScroll) {
      scrollCoordinator.nudgeScroll(e.deltaY)
      return
    }
    const atTop = el.scrollTop <= 1 && e.deltaY < 0
    const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 1 && e.deltaY > 0
    if (atTop || atBottom) {
      scrollCoordinator.nudgeScroll(e.deltaY)
    }
  }

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchYRef.current = e.touches[0]?.clientY ?? null
  }

  const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    const currentY = e.touches[0]?.clientY
    if (currentY !== undefined && touchYRef.current !== null) {
      const deltaY = touchYRef.current - currentY
      touchYRef.current = currentY
      scrollCoordinator.nudgeScroll(deltaY * 1.4)
    }
  }

  const storyParagraphs =
    chapter.paragraphs && chapter.paragraphs.length > 0
      ? chapter.paragraphs
      : [chapter.body]
  const isLongChapter = storyParagraphs.length >= 3

  return (
    /* Strictly placed in the right 52% (ml-auto max-w-xl) so left 42% 3D diorama never collides */
    <div className="mx-auto flex h-full w-full max-w-7xl items-center px-8 pt-24 pb-6 pr-16 lg:pr-20">
      <motion.div
        variants={getCardVariants('right', direction)}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="pointer-events-auto ml-auto w-full max-w-xl will-change-transform"
      >
        {/* Colored Folder Tab */}
        <div className="flex items-end pl-4">
          <span
            className={`inline-flex items-center gap-1.5 rounded-t-2xl border-2 border-b-0 border-[#09090B] px-4 py-1.5 font-sans text-xs font-extrabold tracking-wider uppercase ${accent.bg} ${accent.text}`}
          >
            {chapter.chapterLabel} &bull; {chapter.period}
          </span>
        </div>

        <article
          onWheel={handleWheel}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          className="custom-scrollbar max-h-[calc(100vh-10.25rem)] w-full overflow-y-auto rounded-tr-3xl rounded-b-3xl border-2 border-[#09090B] bg-white shadow-[6px_6px_0px_#09090B] md:max-h-[calc(100vh-9.25rem)]"
        >
          {/* Folder-Tab Accent Header */}
          <motion.div
            variants={textItemVariants}
            className={`border-b-2 border-[#09090B] px-8 py-5 ${accent.bg} ${accent.text}`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-3xl leading-[0.95] tracking-tight uppercase sm:text-4xl">
                  {chapter.title}
                </h2>
                {chapter.subtitle && (
                  <p className={`mt-1.5 font-sans text-xs leading-snug font-bold sm:text-sm ${accent.subText}`}>
                    {chapter.subtitle}
                  </p>
                )}
              </div>
              <span className="font-display text-5xl leading-[0.95] tracking-tight uppercase">
                {chapter.chapterNumber}
              </span>
            </div>
          </motion.div>

          <div className={isLongChapter ? 'p-7' : 'p-8'}>
            <motion.div
              variants={textItemVariants}
              className={
                isLongChapter
                  ? 'space-y-3 font-sans text-[14.5px] leading-relaxed font-medium text-[#09090B]/90'
                  : 'space-y-3.5 font-sans text-[15.5px] leading-relaxed font-medium text-[#09090B]/90'
              }
            >
              {storyParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </motion.div>

            <motion.div
              variants={textItemVariants}
              className="mt-5 flex flex-wrap gap-1.5"
            >
              {chapter.highlights.map((item, hIdx) => {
                const pillAccent = NEO_ACCENTS[(chapter.index + hIdx) % NEO_ACCENTS.length] ?? NEO_ACCENTS[1]
                return (
                  <span
                    key={item}
                    className={`rounded-full border-2 border-[#09090B] px-3 py-0.5 font-sans text-[10.5px] font-extrabold tracking-wider uppercase ${pillAccent.bg} ${pillAccent.text}`}
                  >
                    {item}
                  </span>
                )
              })}
            </motion.div>

            <motion.div
              variants={textItemVariants}
              className="mt-6 flex items-center justify-between gap-3 border-t-2 border-[#09090B] pt-4"
            >
              <span className="font-mono text-[10px] font-bold leading-snug text-[#09090B]/70">
                3D: {chapter.sculptureCaption}
              </span>
              <button
                type="button"
                onClick={() => scrollCoordinator.scrollToChapter(chapter.index + 1)}
                className="inline-flex shrink-0 items-center gap-1 rounded-full border-2 border-[#09090B] bg-[#A3E635] px-4 py-1.5 font-sans text-xs font-extrabold tracking-wider text-[#09090B] uppercase shadow-[3px_3px_0px_#09090B] transition hover:-translate-y-0.5 hover:bg-[#2563EB] hover:text-white"
              >
                Next
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          </div>
        </article>
      </motion.div>
    </div>
  )
}

export function StoryOverlay() {
  const { visibleChapter, activeChapter, direction } = useChapterUIState()

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return
      }
      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        if (activeChapter < 6) {
          e.preventDefault()
          scrollCoordinator.scrollToChapter(activeChapter + 1)
        }
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        if (activeChapter > 0 && activeChapter < 6) {
          e.preventDefault()
          scrollCoordinator.scrollToChapter(activeChapter - 1)
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeChapter])

  return (
    <main className="pointer-events-none fixed inset-0 z-20 overflow-hidden">
      <AnimatePresence mode="wait">
        {visibleChapter === 0 && (
          <HeroSplitSection key="chapter-0" direction={direction} />
        )}
        {visibleChapter !== null &&
          visibleChapter >= 1 &&
          visibleChapter <= 5 && (
            <StoryChapterCard
              key={`chapter-${visibleChapter}`}
              chapter={CHAPTERS[visibleChapter]}
              direction={direction}
            />
          )}
        {visibleChapter === 6 && <ShowcasePage key="chapter-6" />}
      </AnimatePresence>
    </main>
  )
}
