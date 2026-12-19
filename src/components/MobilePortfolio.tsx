import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Briefcase,
  Check,
  CheckCircle2,
  Copy,
  Cpu,
  Mail,
  Menu,
  X,
} from 'lucide-react'
import {
  CERTIFICATIONS,
  CHAPTERS,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
  type ProjectData,
} from '../data/portfolioData'
import { MobileIsometricIsland } from './canvas/MobileIsometricIsland'
import { GithubIcon, LinkedinIcon } from './ui/SocialIcons'

const STORY_CHAPTERS = CHAPTERS.slice(1, 6)

const NEO_ACCENTS = [
  { bg: 'bg-[#2563EB]', text: 'text-white' }, // 0: Electric Cobalt
  { bg: 'bg-[#A3E635]', text: 'text-[#09090B]' }, // 1: Acid Lime
  { bg: 'bg-[#38BDF8]', text: 'text-[#09090B]' }, // 2: Sky Cyan
  { bg: 'bg-[#C7D2FE]', text: 'text-[#09090B]' }, // 3: Soft Periwinkle
  { bg: 'bg-[#FEF08A]', text: 'text-[#09090B]' }, // 4: Warm Butter
] as const

const PROJECT_CALLOUTS: Record<string, string> = {
  'fraud-gnn': '0.934 AUC-PR',
  'review-nlp': '568K Reviews',
  'music-warehouse': '20 dbt Tests',
  'sterile-gesture': '30fps Touchless',
  'cnn-image-classifier': 'MNIST CNN',
}

interface BridgePillar {
  id: string
  pillLabel: string
  headline: string
  description: string
  tags: string[]
}

const BRIDGE_PILLARS: BridgePillar[] = [
  {
    id: 'bba',
    pillLabel: '01 BBA STRATEGY',
    headline: 'Commercial Instinct Grounded in Business Fundamentals',
    description:
      'Graduated in BBA General Management (May 2025) from Indore Institute of Management & Research—learning how revenue models, financial risk, and KPI scorecards work before turning raw datasets into executive recommendations at AtliQ Technologies & Deloitte.',
    tags: ['Revenue & Unit Economics', 'Deloitte Consulting Sim', 'AtliQ Data Analyst Intern'],
  },
  {
    id: 'ai',
    pillLabel: '02 DATA & GENAI',
    headline: 'Hands-On ML, Graph Networks & Production Data Pipelines',
    description:
      'Modelled 1.1M+ records across 5 end-to-end systems—from 590K-transaction Graph Neural Networks (0.934 AUC-PR) and DistilBERT NLP on 568K reviews to DuckDB + dbt ELT warehouses and 30fps PyTorch computer vision.',
    tags: ['PyTorch & PyG', 'DistilBERT & LightGBM', 'DuckDB + dbt-core'],
  },
  {
    id: 'mba',
    pillLabel: '03 DAVV MBA(CM)',
    headline: 'School of Computer Science & IT, DAVV Indore',
    description:
      'Pursuing a 2-year MBA in Computer Management uniting DBMS (SQL, PL/SQL, MongoDB), Java, Software Engineering, Cloud (AWS, Docker, Kubernetes), and ERP/MIS with Business Analytics (Power BI, Tableau & statistical inference).',
    tags: ['DBMS & Cloud Architecture', 'ERP & MIS Strategy', 'Power BI & Tableau'],
  },
]

export function MobilePortfolio() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const islandProgressRef = useRef(0)

  const [activeZone, setActiveZone] = useState(1)
  const [slideDirection, setSlideDirection] = useState<1 | -1>(1)
  const [activePillar, setActivePillar] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null)
  const [activeTab, setActiveTab] = useState<'stack' | 'certs'>('stack')
  const [copiedEmail, setCopiedEmail] = useState(false)

  const totalToolsCount = SKILL_CATEGORIES.reduce(
    (sum, category) => sum + category.items.length,
    0,
  )

  const activeChapter = STORY_CHAPTERS[activeZone - 1] ?? STORY_CHAPTERS[0]
  const currentPillar = BRIDGE_PILLARS[activePillar] ?? BRIDGE_PILLARS[0]
  const chapterAccent = NEO_ACCENTS[(activeZone - 1) % NEO_ACCENTS.length] ?? NEO_ACCENTS[0]

  // Keep 3D camera progress ref synchronized with the active carousel zone (zero per-frame re-renders)
  useEffect(() => {
    islandProgressRef.current = (activeZone - 1) / Math.max(1, STORY_CHAPTERS.length - 1)
  }, [activeZone])

  const selectZone = useCallback(
    (nextZone: number) => {
      const clamped = Math.max(1, Math.min(STORY_CHAPTERS.length, nextZone))
      setSlideDirection(clamped >= activeZone ? 1 : -1)
      setActiveZone(clamped)
    },
    [activeZone],
  )

  const handlePrevZone = useCallback(() => {
    const prev = activeZone <= 1 ? STORY_CHAPTERS.length : activeZone - 1
    setSlideDirection(-1)
    setActiveZone(prev)
  }, [activeZone])

  const handleNextZone = useCallback(() => {
    const next = activeZone >= STORY_CHAPTERS.length ? 1 : activeZone + 1
    setSlideDirection(1)
    setActiveZone(next)
  }, [activeZone])

  const scrollToSection = useCallback((id: string) => {
    setMenuOpen(false)
    const scrollEl = scrollRef.current
    const target = document.getElementById(id)
    if (!scrollEl || !target) return
    const targetTop =
      scrollEl.scrollTop +
      (target.getBoundingClientRect().top - scrollEl.getBoundingClientRect().top) -
      10
    scrollEl.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' })
  }, [])

  const handleCopyEmail = useCallback(() => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(PROFILE.email).catch(() => {})
    }
    setCopiedEmail(true)
    window.setTimeout(() => setCopiedEmail(false), 2200)
  }, [])

  return (
    <div
      ref={scrollRef}
      className="no-scrollbar relative h-[100dvh] w-screen overflow-x-hidden overflow-y-auto bg-[#EFF6FF] font-sans text-[#09090B]"
    >
      {/* 1. ELECTRIC COBALT & ACID LIME NEO-BRUTALIST HERO (100dvh) */}
      <section
        id="mobile-hero"
        className="relative flex min-h-[100dvh] flex-col justify-between overflow-hidden border-b-2 border-[#09090B] bg-[#2563EB] px-4 pt-5 pb-6 text-white"
      >
        {/* Top Header Controls: Pure-White Badge, Acid Lime Status & MENU Pill */}
        <div className="relative z-20 flex flex-col items-start gap-2.5">
          <div className="flex w-full items-center justify-between gap-2">
            <span className="rounded-full border-2 border-[#09090B] bg-white px-3 py-1 font-sans text-xs font-extrabold tracking-wider text-[#09090B] uppercase shadow-[3px_3px_0px_#09090B]">
              PORTFOLIO
            </span>
            <div className="flex items-center gap-1.5">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#09090B] bg-white text-[#09090B] shadow-[3px_3px_0px_#09090B] transition active:scale-95"
              >
                <GithubIcon className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#09090B] bg-white text-[#09090B] shadow-[3px_3px_0px_#09090B] transition active:scale-95"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#09090B] bg-[#A3E635] px-3.5 py-1.5 font-sans text-xs font-extrabold tracking-wider text-[#09090B] uppercase shadow-[3px_3px_0px_#09090B] transition active:scale-95"
              >
                <Menu className="h-3.5 w-3.5 text-[#09090B]" />
                MENU
              </button>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#09090B] bg-[#A3E635] px-3 py-1 shadow-[3px_3px_0px_#09090B]">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2563EB] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#09090B]" />
            </span>
            <span className="font-sans text-[11px] font-extrabold tracking-wider text-[#09090B] uppercase">
              Open to Data Science, Data Analytics &amp; GenAI Roles
            </span>
          </div>
        </div>

        {/* Crisp White Anton Display Typography + Centered Neo-Brutalist Pop-Out Profile Card */}
        <div className="relative my-auto flex flex-col items-center pt-3">
          <h1
            aria-label="Soham Joshi"
            className="font-display relative z-10 w-full text-center text-[15vw] leading-[0.92] tracking-tight text-white uppercase drop-shadow-[4px_4px_0px_#09090B] select-none"
          >
            SOHAM <span className="text-[#A3E635]">JOSHI</span>
          </h1>

          {/* Centered Soft Periwinkle Pop-Out Profile Card */}
          <div className="relative z-20 mx-auto mt-4 w-[240px] overflow-visible rounded-3xl border-2 border-[#09090B] bg-[#C7D2FE] shadow-[5px_5px_0px_#09090B]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[22px] opacity-25"
              style={{
                backgroundImage: 'radial-gradient(#09090B 1.2px, transparent 1.2px)',
                backgroundSize: '13px 13px',
              }}
            />

            {/* Top White Window Bar */}
            <div className="relative z-10 flex items-center justify-between gap-2 rounded-t-[22px] border-b-2 border-[#09090B] bg-white px-3 py-1.5">
              <div className="flex shrink-0 items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#09090B]" />
                <span className="h-2 w-2 rounded-full bg-[#2563EB]" />
                <span className="h-2 w-2 rounded-full bg-[#A3E635] ring-1 ring-[#09090B]" />
              </div>
              <span className="ml-auto text-right font-mono text-[8.5px] font-extrabold tracking-wider text-[#09090B] uppercase">
                INDORE, IN &bull; DATA &amp; AI
              </span>
            </div>

            {/* Pop-Out Cutout Framing (zero text overlap) */}
            <div className="relative z-20 flex h-[215px] items-end justify-center overflow-visible rounded-b-[22px]">
              <img
                src="/soham.png"
                alt="Soham Joshi"
                className="relative z-20 h-[220px] w-auto max-w-none rounded-b-[22px] object-contain object-bottom [filter:drop-shadow(0_0_2px_#09090B)_drop-shadow(0_10px_14px_rgba(9,9,11,0.24))] select-none"
              />
            </div>

            {/* Bottom-Left Floating White Pill */}
            <div className="absolute -bottom-3 -left-2.5 z-30 rounded-full border-2 border-[#09090B] bg-white px-2.5 py-0.5 font-sans text-[9.5px] font-extrabold tracking-wider whitespace-nowrap text-[#09090B] uppercase shadow-[3px_3px_0px_#09090B]">
              BBA → DATA &amp; AI → DAVV MBA
            </div>
          </div>

          {/* Compact Horizontal Row of Email, GitHub, and LinkedIn Buttons */}
          <div className="relative z-30 mt-5 flex flex-nowrap items-center justify-center gap-2">
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email Soham Joshi"
              className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#09090B] bg-white px-3 py-1.5 font-sans text-[11px] font-extrabold tracking-wider text-[#09090B] uppercase shadow-[3px_3px_0px_#09090B] transition active:scale-95"
            >
              <Mail className="h-3.5 w-3.5 text-[#2563EB]" />
              Email
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#09090B] bg-white px-3 py-1.5 font-sans text-[11px] font-extrabold tracking-wider text-[#09090B] uppercase shadow-[3px_3px_0px_#09090B] transition active:scale-95"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#09090B] bg-white px-3 py-1.5 font-sans text-[11px] font-extrabold tracking-wider text-[#09090B] uppercase shadow-[3px_3px_0px_#09090B] transition active:scale-95"
            >
              <LinkedinIcon className="h-3.5 w-3.5 text-[#2563EB]" />
              LinkedIn
            </a>
          </div>

          {/* Pure-White Summary Card with 2px Border & Hard Offset Shadow */}
          <div className="relative z-30 mt-3.5 w-full rounded-[1.75rem] border-2 border-[#09090B] bg-white p-4 text-[#09090B] shadow-[4px_4px_0px_#09090B]">
            <p className="text-center font-sans text-xs font-extrabold tracking-wider text-[#2563EB] uppercase">
              1.1M+ Data Points • DAVV MBA(CM) • 12 Certs
            </p>
            <p className="mt-1.5 text-center font-sans text-[12.5px] leading-relaxed font-medium text-[#09090B]/80">
              {PROFILE.subheadline}
            </p>

            {/* Primary Acid Lime CTA + Secondary Pure White CTA */}
            <div className="mt-3.5 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => scrollToSection('mobile-story')}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border-2 border-[#09090B] bg-[#A3E635] px-3.5 py-2.5 font-sans text-xs font-extrabold tracking-wider text-[#09090B] uppercase shadow-[3px_3px_0px_#09090B] transition active:scale-95"
              >
                Explore 3D World
                <ArrowDown className="h-3.5 w-3.5 text-[#09090B]" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('mobile-work')}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border-2 border-[#09090B] bg-white px-3.5 py-2.5 font-sans text-xs font-extrabold tracking-wider text-[#09090B] uppercase shadow-[3px_3px_0px_#09090B] transition active:scale-95"
              >
                Projects
                <ArrowUpRight className="h-3.5 w-3.5 text-[#2563EB]" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE 3D STORY STAGE & FOLDER-TAB CAROUSEL (Chapters 01-05) */}
      <section id="mobile-story" className="px-4 pt-6 pb-4">
        <div className="mb-3 flex items-end justify-between gap-2">
          <div>
            <span className="inline-block rounded-full border-2 border-[#09090B] bg-[#38BDF8] px-2.5 py-0.5 font-sans text-[10px] font-extrabold tracking-wider text-[#09090B] uppercase">
              INTERACTIVE 3D STORY STAGE
            </span>
            <h2 className="font-display mt-1.5 text-3xl leading-[0.95] tracking-tight text-[#09090B] uppercase">
              5 Milestones in 3D
            </h2>
          </div>
          <span className="rounded-full border-2 border-[#09090B] bg-white px-3 py-1 font-sans text-xs font-extrabold tracking-wider text-[#09090B] uppercase shadow-[3px_3px_0px_#09090B]">
            0{activeZone} / 0{STORY_CHAPTERS.length}
          </span>
        </div>

        {/* Neo-Brutalist 3D Carousel Stage */}
        <div className="overflow-hidden rounded-[2rem] border-2 border-[#09090B] bg-white shadow-[4px_4px_0px_#09090B]">
          {/* Electric Cobalt Header Strip */}
          <div className="border-b-2 border-[#09090B] bg-[#2563EB] px-4 pt-4 pb-3 text-white">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-full border-2 border-[#09090B] bg-[#A3E635] px-3 py-0.5 font-sans text-xs font-extrabold tracking-wider text-[#09090B] uppercase">
                {activeChapter.chapterLabel} • {activeChapter.period}
              </span>
            </div>
            <h3 className="font-display mt-2 text-3xl leading-[0.95] tracking-tight text-white uppercase">
              {activeChapter.title}
            </h3>
          </div>

          {/* Soft Ice-Blue 3D Isometric Career Island Canvas */}
          <MobileIsometricIsland progressRef={islandProgressRef} activeZone={activeZone} />

          {/* Bottom <- / -> Controls + Acid Lime Active Slider Bar */}
          <div className="border-t-2 border-[#09090B] bg-white px-4 pt-3 pb-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrevZone}
                aria-label="Previous chapter"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-[#09090B] bg-[#A3E635] text-[#09090B] shadow-[3px_3px_0px_#09090B] transition active:scale-95"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>

              {/* Slider Progress Bar with Acid Lime Fill */}
              <div className="flex-1">
                <div className="h-2.5 w-full overflow-hidden rounded-full border-2 border-[#09090B] bg-[#EFF6FF]">
                  <motion.div
                    className="h-full bg-[#2563EB]"
                    initial={false}
                    animate={{ width: `${(activeZone / STORY_CHAPTERS.length) * 100}%` }}
                    transition={{ type: 'spring', stiffness: 280, damping: 28 }}
                  />
                </div>
                <div className="mt-2 flex items-center justify-between px-0.5">
                  {STORY_CHAPTERS.map((ch, idx) => {
                    const zoneIdx = idx + 1
                    const isCurrent = zoneIdx === activeZone
                    return (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => selectZone(zoneIdx)}
                        className={`rounded-full px-2.5 py-0.5 font-sans text-xs font-extrabold tracking-wider uppercase transition ${
                          isCurrent
                            ? 'border-2 border-[#09090B] bg-[#A3E635] text-[#09090B]'
                            : 'text-[#09090B]/65 hover:text-[#09090B]'
                        }`}
                      >
                        0{zoneIdx}
                      </button>
                    )
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={handleNextZone}
                aria-label="Next chapter"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-[#09090B] bg-[#A3E635] text-[#09090B] shadow-[3px_3px_0px_#09090B] transition active:scale-95"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Folder-Tab Active Chapter Narrative Card */}
        <AnimatePresence mode="wait" custom={slideDirection}>
          <motion.div
            key={activeChapter.id}
            custom={slideDirection}
            initial={{ opacity: 0, x: slideDirection * 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: slideDirection * -24 }}
            transition={{ type: 'spring', stiffness: 260, damping: 26 }}
            className="mt-5"
          >
            {/* Physical Folder-Tab Ear */}
            <div className="flex items-end pl-3">
              <span
                className={`inline-flex items-center gap-1.5 rounded-t-xl border-2 border-b-0 border-[#09090B] px-3.5 py-1 font-sans text-[11px] font-extrabold tracking-wider uppercase ${chapterAccent.bg} ${chapterAccent.text}`}
              >
                ZONE 0{activeZone} → 05 · {activeChapter.period}
              </span>
            </div>

            <article className="overflow-hidden rounded-tr-3xl rounded-b-3xl border-2 border-[#09090B] bg-white p-6 text-[#09090B] shadow-[4px_4px_0px_#09090B]">
              {activeChapter.subtitle && (
                <p className="font-sans text-sm leading-snug font-extrabold text-[#2563EB]">
                  {activeChapter.subtitle}
                </p>
              )}

              <div className="mt-3 space-y-3 font-sans text-[15px] leading-relaxed font-medium text-[#09090B]/85">
                {(activeChapter.paragraphs ?? [activeChapter.body]).map((para, pIdx) => (
                  <p key={pIdx}>{para}</p>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5 pt-1">
                {activeChapter.highlights.map((tag, tIdx) => {
                  const pillAccent = NEO_ACCENTS[(activeZone + tIdx) % NEO_ACCENTS.length] ?? NEO_ACCENTS[1]
                  return (
                    <span
                      key={tag}
                      className={`rounded-full border-2 border-[#09090B] px-3 py-0.5 font-sans text-[10.5px] font-extrabold tracking-wider uppercase ${pillAccent.bg} ${pillAccent.text}`}
                    >
                      {tag}
                    </span>
                  )
                })}
              </div>
            </article>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* 3. "HOW I BRIDGE BOTH WORLDS" 3-PILL SHOWCASE CARD (Electric Cobalt) */}
      <section id="mobile-bridge" className="px-4 py-4">
        <div className="flex items-end pl-3">
          <span className="inline-block rounded-t-xl border-2 border-b-0 border-[#09090B] bg-[#A3E635] px-3.5 py-1 font-sans text-[11px] font-extrabold tracking-wider text-[#09090B] uppercase">
            UNIQUE VALUE PROPOSITION
          </span>
        </div>

        <div className="rounded-tr-3xl rounded-b-3xl border-2 border-[#09090B] bg-[#2563EB] p-6 text-white shadow-[4px_4px_0px_#09090B]">
          <h2 className="font-display text-3xl leading-[0.95] tracking-tight text-white uppercase">
            How I Bridge Both Worlds
          </h2>

          {/* Interactive 3 Selector Pills: Acid Lime vs Pure White */}
          <div className="mt-4 flex flex-wrap gap-2">
            {BRIDGE_PILLARS.map((pillar, idx) => {
              const isSelected = idx === activePillar
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActivePillar(idx)}
                  className={`rounded-full border-2 border-[#09090B] px-3.5 py-1.5 font-sans text-xs font-extrabold tracking-wider uppercase shadow-[3px_3px_0px_#09090B] transition active:scale-95 ${
                    isSelected
                      ? 'bg-[#A3E635] text-[#09090B]'
                      : 'bg-white text-[#09090B] hover:bg-[#EFF6FF]'
                  }`}
                >
                  {pillar.pillLabel}
                </button>
              )
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentPillar.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="mt-4 rounded-2xl border-2 border-[#09090B] bg-white p-4 text-[#09090B] shadow-[3px_3px_0px_#09090B]"
            >
              <h3 className="font-display text-xl leading-[0.95] tracking-tight text-[#09090B] uppercase">
                {currentPillar.headline}
              </h3>
              <p className="mt-2 font-sans text-[13.5px] leading-relaxed font-medium text-[#09090B]/85">
                {currentPillar.description}
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {currentPillar.tags.map((tag, tIdx) => {
                  const tagAccent = NEO_ACCENTS[(tIdx + 2) % NEO_ACCENTS.length] ?? NEO_ACCENTS[2]
                  return (
                    <span
                      key={tag}
                      className={`rounded-full border-2 border-[#09090B] px-3 py-0.5 font-sans text-[10.5px] font-extrabold tracking-wider uppercase ${tagAccent.bg} ${tagAccent.text}`}
                    >
                      {tag}
                    </span>
                  )
                })}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 4. INTERACTIVE PROJECT DECK (Horizontal Snap-Scrolling Folder-Tab Cards) */}
      <section id="mobile-work" className="pt-5 pb-6">
        <div className="px-4">
          <span className="inline-block rounded-full border-2 border-[#09090B] bg-[#C7D2FE] px-2.5 py-0.5 font-sans text-[10px] font-extrabold tracking-wider text-[#09090B] uppercase">
            FEATURED WORK • 5 SHIPPED SYSTEMS
          </span>
          <div className="mt-1.5 flex items-end justify-between gap-2">
            <h2 className="font-display text-3xl leading-[0.95] tracking-tight text-[#09090B] uppercase">
              Projects &amp; Pipelines
            </h2>
            <span className="font-sans text-xs font-extrabold tracking-wider text-[#09090B]/70 uppercase">
              Swipe →
            </span>
          </div>
        </div>

        <div className="no-scrollbar mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4">
          {PROJECTS.map((project, index) => {
            const callout = PROJECT_CALLOUTS[project.id] ?? project.metricBadge
            const tabAccent = NEO_ACCENTS[index % NEO_ACCENTS.length] ?? NEO_ACCENTS[0]
            const badgeAccent = NEO_ACCENTS[(index + 1) % NEO_ACCENTS.length] ?? NEO_ACCENTS[1]
            return (
              <motion.div
                key={project.id}
                role="button"
                tabIndex={0}
                onClick={() => setSelectedProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setSelectedProject(project)
                  }
                }}
                whileTap={{ scale: 0.985 }}
                className="flex w-[84vw] max-w-[330px] shrink-0 snap-center flex-col"
              >
                {/* Folder-Tab Ear */}
                <div className="flex items-end pl-3">
                  <span
                    className={`inline-flex items-center rounded-t-xl border-2 border-b-0 border-[#09090B] px-3 py-1 font-sans text-[10px] font-extrabold tracking-wider uppercase ${tabAccent.bg} ${tabAccent.text}`}
                  >
                    0{index + 1} · {project.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between rounded-tr-3xl rounded-b-3xl border-2 border-[#09090B] bg-white p-5 text-[#09090B] shadow-[4px_4px_0px_#09090B]">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full border-2 border-[#09090B] px-3 py-0.5 font-sans text-[11px] font-extrabold tracking-wider uppercase ${badgeAccent.bg} ${badgeAccent.text}`}
                      >
                        {callout}
                      </span>
                      <span className="font-mono text-[10px] font-bold text-[#09090B]/65">
                        {project.scaleBadge}
                      </span>
                    </div>

                    <h3 className="font-display mt-3 text-2xl leading-[0.95] tracking-tight text-[#09090B] uppercase">
                      {project.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 font-sans text-[13.5px] leading-relaxed font-medium text-[#09090B]/80">
                      {project.summary}
                    </p>

                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[#09090B] bg-[#EFF6FF] px-2.5 py-0.5 font-sans text-[10.5px] font-extrabold tracking-wider text-[#09090B] uppercase"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t-2 border-[#09090B] pt-3.5">
                    <span className="font-sans text-xs font-extrabold tracking-wider text-[#09090B] uppercase">
                      Tap for Details
                    </span>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 rounded-full border-2 border-[#09090B] bg-[#A3E635] px-3.5 py-1.5 font-sans text-xs font-extrabold tracking-wider text-[#09090B] uppercase shadow-[3px_3px_0px_#09090B] transition active:scale-95"
                    >
                      GitHub
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#09090B]" />
                    </a>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* 5. TABBED TECH STACK & CERTIFICATIONS */}
      <section id="mobile-stack" className="px-4 pt-3 pb-8">
        <span className="inline-block rounded-full border-2 border-[#09090B] bg-[#FEF08A] px-2.5 py-0.5 font-sans text-[10px] font-extrabold tracking-wider text-[#09090B] uppercase">
          TECHNICAL ARSENAL &amp; CREDENTIALS
        </span>
        <h2 className="font-display mt-1.5 text-3xl leading-[0.95] tracking-tight text-[#09090B] uppercase">
          Tools &amp; Certifications
        </h2>

        {/* Segmented 2-Tab Switcher */}
        <div className="mt-4 grid grid-cols-2 gap-1.5 rounded-full border-2 border-[#09090B] bg-white p-1 shadow-[4px_4px_0px_#09090B]">
          <button
            type="button"
            onClick={() => setActiveTab('stack')}
            className={`rounded-full py-2.5 font-sans text-xs font-extrabold tracking-wider uppercase transition ${
              activeTab === 'stack'
                ? 'border-2 border-[#09090B] bg-[#2563EB] text-white'
                : 'text-[#09090B] hover:bg-[#EFF6FF]'
            }`}
          >
            Tech Stack ({totalToolsCount})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('certs')}
            className={`rounded-full py-2.5 font-sans text-xs font-extrabold tracking-wider uppercase transition ${
              activeTab === 'certs'
                ? 'border-2 border-[#09090B] bg-[#2563EB] text-white'
                : 'text-[#09090B] hover:bg-[#EFF6FF]'
            }`}
          >
            Certifications ({CERTIFICATIONS.length})
          </button>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'stack' ? (
            <motion.div
              key="stack-tab"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="mt-4 space-y-4"
            >
              {SKILL_CATEGORIES.map((group, idx) => {
                const tabAccent = NEO_ACCENTS[idx % NEO_ACCENTS.length] ?? NEO_ACCENTS[0]
                return (
                  <div key={group.category} className="flex flex-col">
                    <div className="flex items-end pl-3">
                      <span
                        className={`inline-block rounded-t-xl border-2 border-b-0 border-[#09090B] px-3 py-1 font-sans text-[10px] font-extrabold tracking-wider uppercase ${tabAccent.bg} ${tabAccent.text}`}
                      >
                        0{idx + 1} · {group.category}
                      </span>
                    </div>
                    <div className="rounded-tr-3xl rounded-b-3xl border-2 border-[#09090B] bg-white p-4 shadow-[4px_4px_0px_#09090B]">
                      <div className="flex flex-wrap gap-2">
                        {group.items.map((tool, tIdx) => {
                          const iconAccent = NEO_ACCENTS[(idx + tIdx) % NEO_ACCENTS.length] ?? NEO_ACCENTS[0]
                          return (
                            <span
                              key={tool.name}
                              className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#09090B] bg-[#EFF6FF] px-3 py-1 font-sans text-xs font-extrabold tracking-wide text-[#09090B]"
                            >
                              <span
                                className={`inline-flex h-4 w-4 items-center justify-center rounded-full border border-[#09090B] text-[8px] font-extrabold ${iconAccent.bg} ${iconAccent.text}`}
                              >
                                {tool.badge.slice(0, 2)}
                              </span>
                              {tool.name}
                            </span>
                          )
                        })}
                      </div>
                    </div>
                  </div>
                )
              })}
            </motion.div>
          ) : (
            <motion.div
              key="certs-tab"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="mt-4 grid grid-cols-1 gap-3"
            >
              {CERTIFICATIONS.map((cert, idx) => {
                const badgeAccent = NEO_ACCENTS[idx % NEO_ACCENTS.length] ?? NEO_ACCENTS[0]
                return (
                  <div
                    key={cert.id}
                    className="overflow-hidden rounded-2xl border-2 border-[#09090B] bg-white shadow-[4px_4px_0px_#09090B]"
                  >
                    <div
                      className={`flex items-center justify-between border-b-2 border-[#09090B] px-3.5 py-1 font-sans text-[10px] font-extrabold tracking-wider uppercase ${badgeAccent.bg} ${badgeAccent.text}`}
                    >
                      <span>{cert.domain}</span>
                      <span className="font-mono">{cert.year}</span>
                    </div>
                    <div className="flex items-start gap-2.5 p-3.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                      <div className="min-w-0">
                        <p className="font-sans text-[13.5px] leading-snug font-extrabold text-[#09090B]">
                          {cert.title}
                        </p>
                        <p className="mt-0.5 font-sans text-xs font-semibold text-[#09090B]/70">
                          {cert.issuer}
                        </p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* EDITORIAL CONTACT CARD (Electric Cobalt) */}
      <section id="mobile-contact" className="px-4 pt-2 pb-28">
        <div className="rounded-3xl border-2 border-[#09090B] bg-[#2563EB] p-6 text-white shadow-[4px_4px_0px_#09090B]">
          <div className="flex items-center gap-3.5">
            <img
              src="/soham.png"
              alt="Soham Joshi"
              className="h-14 w-14 shrink-0 rounded-full border-2 border-[#09090B] bg-[#A3E635] object-cover object-top shadow-[3px_3px_0px_#09090B]"
            />
            <div>
              <span className="inline-block rounded-full border-2 border-[#09090B] bg-[#A3E635] px-2.5 py-0.5 font-sans text-[10px] font-extrabold tracking-wider text-[#09090B] uppercase">
                LET&apos;S BUILD VALUE
              </span>
              <h3 className="font-display mt-1 text-2xl leading-[0.95] tracking-tight text-white uppercase">
                {PROFILE.name}
              </h3>
              <p className="mt-0.5 font-sans text-xs font-bold text-blue-100">
                {PROFILE.statusBadge}
              </p>
            </div>
          </div>

          <p className="mt-4 font-sans text-xs leading-relaxed font-semibold text-[#FEF08A]">
            {PROFILE.targetRolesLine}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#09090B] bg-[#A3E635] px-4 py-2 font-sans text-xs font-extrabold tracking-wider text-[#09090B] uppercase shadow-[3px_3px_0px_#09090B] transition active:scale-95"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>Copied {PROFILE.email}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>{PROFILE.email}</span>
                </>
              )}
            </button>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#09090B] bg-white px-3.5 py-2 font-sans text-xs font-extrabold tracking-wider text-[#09090B] uppercase shadow-[3px_3px_0px_#09090B]"
            >
              LinkedIn
              <ArrowUpRight className="h-3.5 w-3.5 text-[#2563EB]" />
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#09090B] bg-white px-3.5 py-2 font-sans text-xs font-extrabold tracking-wider text-[#09090B] uppercase shadow-[3px_3px_0px_#09090B]"
            >
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5 text-[#2563EB]" />
            </a>
          </div>
        </div>
      </section>

      {/* BOTTOM FLOATING THUMB DOCK (Pitch Ink + Acid Lime CTA) */}
      <nav
        aria-label="Mobile quick navigation"
        className="fixed bottom-4 left-1/2 z-50 flex w-max max-w-[95vw] -translate-x-1/2 items-center gap-0.5 rounded-full border-2 border-[#09090B] bg-[#09090B] px-1.5 py-1.5 text-white shadow-[4px_4px_0px_#2563EB]"
      >
        <button
          type="button"
          onClick={() => scrollToSection('mobile-story')}
          className="inline-flex shrink-0 items-center gap-1 rounded-full px-1.5 py-1.5 font-sans text-[9.5px] font-extrabold tracking-normal whitespace-nowrap text-white uppercase transition hover:bg-white/10 active:scale-95"
        >
          <BookOpen className="h-3 w-3 text-[#A3E635]" />
          <span>Story</span>
        </button>

        <button
          type="button"
          onClick={() => scrollToSection('mobile-work')}
          className="inline-flex shrink-0 items-center gap-1 rounded-full px-1.5 py-1.5 font-sans text-[9.5px] font-extrabold tracking-normal whitespace-nowrap text-white uppercase transition hover:bg-white/10 active:scale-95"
        >
          <Briefcase className="h-3 w-3 text-[#38BDF8]" />
          <span>Work</span>
        </button>

        <button
          type="button"
          onClick={() => scrollToSection('mobile-stack')}
          className="inline-flex shrink-0 items-center gap-1 rounded-full px-1.5 py-1.5 font-sans text-[9.5px] font-extrabold tracking-normal whitespace-nowrap text-white uppercase transition hover:bg-white/10 active:scale-95"
        >
          <Cpu className="h-3 w-3 text-[#FEF08A]" />
          <span>Stack</span>
        </button>

        <span className="mx-0.5 h-3.5 w-px shrink-0 bg-white/25" />

        <button
          type="button"
          onClick={handleCopyEmail}
          className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#09090B] bg-[#A3E635] px-2 py-1.5 font-sans text-[9.5px] font-extrabold tracking-normal whitespace-nowrap text-[#09090B] uppercase transition active:scale-95"
        >
          {copiedEmail ? (
            <>
              <CheckCircle2 className="h-3 w-3 shrink-0" />
              <span>Copied ✓</span>
            </>
          ) : (
            <>
              <Copy className="h-3 w-3 shrink-0" />
              <span>Copy Email</span>
            </>
          )}
        </button>

        <a
          href={PROFILE.linkedinUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
          className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white transition hover:bg-[#2563EB]"
        >
          <LinkedinIcon className="h-3.5 w-3.5" />
        </a>

        <a
          href={PROFILE.githubUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white transition hover:bg-[#2563EB]"
        >
          <GithubIcon className="h-3.5 w-3.5" />
        </a>
      </nav>

      {/* QUICK-JUMP MENU DRAWER */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="menu-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 z-50 flex items-start justify-end bg-[#09090B]/50 p-4 backdrop-blur-xs"
          >
            <motion.div
              key="menu-panel"
              initial={{ opacity: 0, y: -16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xs rounded-3xl border-2 border-[#09090B] bg-white p-5 text-[#09090B] shadow-[6px_6px_0px_#09090B]"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full border-2 border-[#09090B] bg-[#2563EB] px-3 py-0.5 font-sans text-xs font-extrabold tracking-wider text-white uppercase">
                  NAVIGATION
                </span>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#09090B] bg-[#A3E635] text-[#09090B]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-4 flex flex-col gap-2">
                {[
                  { label: '00 · Hero & Profile', target: 'mobile-hero' },
                  { label: '01 · 3D Career Story', target: 'mobile-story' },
                  { label: '02 · Bridge Showcase', target: 'mobile-bridge' },
                  { label: '03 · Projects & Pipelines', target: 'mobile-work' },
                  { label: '04 · Tech Stack & Certs', target: 'mobile-stack' },
                  { label: '05 · Contact Soham', target: 'mobile-contact' },
                ].map((item) => (
                  <button
                    key={item.target}
                    type="button"
                    onClick={() => scrollToSection(item.target)}
                    className="flex items-center justify-between rounded-full border-2 border-[#09090B] bg-[#EFF6FF] px-4 py-2.5 text-left font-sans text-xs font-extrabold tracking-wider text-[#09090B] uppercase shadow-[2px_2px_0px_#09090B] transition active:scale-98"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#2563EB]" />
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SLIDE-UP PROJECT DETAIL BOTTOM SHEET */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            key="project-sheet-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-end bg-[#09090B]/55 backdrop-blur-xs"
          >
            <motion.div
              key="project-sheet-panel"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[84dvh] w-full overflow-y-auto rounded-t-[2rem] border-t-2 border-[#09090B] bg-white p-6 text-[#09090B] shadow-2xl"
            >
              {/* Drag Handle + Header */}
              <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-[#09090B]/25" />
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="font-sans text-xs font-extrabold tracking-wider text-[#2563EB] uppercase">
                    {selectedProject.category}
                  </span>
                  <h3 className="font-display mt-1 text-2xl leading-[0.95] tracking-tight text-[#09090B] uppercase">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-[#09090B] bg-[#A3E635] text-[#09090B] shadow-[2px_2px_0px_#09090B]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Deduplicated Metric & Callout Badges */}
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1 rounded-full border-2 border-[#09090B] bg-[#2563EB] px-3 py-1 font-sans text-xs font-extrabold tracking-wider text-white uppercase">
                  <Award className="h-3.5 w-3.5 text-[#A3E635]" />
                  {selectedProject.metricBadge}
                </span>
                {PROJECT_CALLOUTS[selectedProject.id] &&
                  PROJECT_CALLOUTS[selectedProject.id] !==
                    selectedProject.metricBadge && (
                    <span className="rounded-full border-2 border-[#09090B] bg-[#38BDF8] px-3 py-1 font-sans text-xs font-extrabold tracking-wider text-[#09090B] uppercase">
                      {PROJECT_CALLOUTS[selectedProject.id]}
                    </span>
                  )}
                <span className="rounded-full border-2 border-[#09090B] bg-[#FEF08A] px-3 py-1 font-sans text-xs font-extrabold tracking-wider text-[#09090B] uppercase">
                  {selectedProject.scaleBadge}
                </span>
              </div>

              {/* Summary & Architecture Highlights */}
              <p className="mt-4 font-sans text-[14.5px] leading-relaxed font-medium text-[#09090B]/85">
                {selectedProject.summary}
              </p>

              <div className="mt-4 rounded-2xl border-2 border-[#09090B] bg-[#EFF6FF] p-4">
                <p className="font-sans text-xs font-extrabold tracking-wider text-[#2563EB] uppercase">
                  Architecture &amp; Verified Highlights
                </p>
                <p className="mt-1.5 font-sans text-[13.5px] leading-relaxed font-semibold text-[#09090B]">
                  {selectedProject.architecture}
                </p>
              </div>

              {/* Tech Stack Badges */}
              <div className="mt-4">
                <p className="font-sans text-xs font-extrabold tracking-wider text-[#09090B]/70 uppercase">
                  Tech Stack
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {selectedProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border-2 border-[#09090B] bg-[#C7D2FE] px-3 py-1 font-sans text-xs font-extrabold tracking-wider text-[#09090B] uppercase"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Primary CTA */}
              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-[#09090B] bg-[#A3E635] px-5 py-3.5 font-sans text-xs font-extrabold tracking-wider text-[#09090B] uppercase shadow-[3px_3px_0px_#09090B] transition active:scale-98"
              >
                Open Repository on GitHub
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
