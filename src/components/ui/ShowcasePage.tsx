import { useCallback, useEffect, useRef, useState, type WheelEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowUp,
  ArrowUpRight,
  Award,
  CheckCircle2,
  Cpu,
  Layers,
  Mail,
  Sparkles,
  X,
} from 'lucide-react'
import {
  CERTIFICATIONS,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
  type ProjectData,
} from '../../data/portfolioData'
import { scrollCoordinator, type ShowcaseSection } from '../../store/scrollState'
import { GithubIcon, LinkedinIcon } from './SocialIcons'

const NEO_ACCENTS = [
  { bg: 'bg-[#2563EB]', text: 'text-white' }, // 0: Electric Cobalt
  { bg: 'bg-[#A3E635]', text: 'text-[#09090B]' }, // 1: Acid Lime
  { bg: 'bg-[#38BDF8]', text: 'text-[#09090B]' }, // 2: Sky Cyan
  { bg: 'bg-[#C7D2FE]', text: 'text-[#09090B]' }, // 3: Soft Periwinkle
  { bg: 'bg-[#FEF08A]', text: 'text-[#09090B]' }, // 4: Warm Butter
] as const

const containerVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.42,
      ease: [0.22, 1, 0.36, 1] as const,
      staggerChildren: 0.045,
      delayChildren: 0.06,
    },
  },
  exit: {
    opacity: 0,
    y: 28,
    scale: 0.98,
    transition: { duration: 0.24, ease: [0.4, 0, 1, 1] as const },
  },
}

const sectionVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] as const },
  },
}

function ProjectFolderCard({
  project,
  idx,
  onSelect,
}: {
  project: ProjectData
  idx: number
  onSelect: (p: ProjectData) => void
}) {
  const accent = NEO_ACCENTS[idx % NEO_ACCENTS.length] ?? NEO_ACCENTS[0]
  const badgeAccent = NEO_ACCENTS[(idx + 1) % NEO_ACCENTS.length] ?? NEO_ACCENTS[1]

  return (
    <motion.div
      whileHover={{ y: -4, transition: { duration: 0.16, ease: 'easeOut' } }}
      whileTap={{ scale: 0.99 }}
      onClick={() => onSelect(project)}
      className="group flex cursor-pointer flex-col"
    >
      {/* Folder-Tab Ear */}
      <div className="flex items-end pl-3">
        <span
          className={`inline-flex items-center rounded-t-xl border-2 border-b-0 border-[#09090B] px-3 py-1 font-sans text-[10px] font-extrabold tracking-wider uppercase ${accent.bg} ${accent.text}`}
        >
          0{idx + 1} · {project.category}
        </span>
      </div>

      <article className="flex flex-1 flex-col justify-between rounded-tr-3xl rounded-b-3xl border-2 border-[#09090B] bg-white p-5 shadow-[6px_6px_0px_#09090B] transition-shadow group-hover:shadow-[8px_8px_0px_#2563EB]">
        <div>
          <div className="flex items-start justify-between gap-2">
            <span
              className={`rounded-full border-2 border-[#09090B] px-2.5 py-0.5 font-sans text-[10px] font-extrabold tracking-wider uppercase ${badgeAccent.bg} ${badgeAccent.text}`}
            >
              {project.metricBadge}
            </span>
            <span className="font-mono text-[10px] font-bold text-[#09090B]/70">
              {project.scaleBadge}
            </span>
          </div>

          <div className="mt-3 flex items-start justify-between gap-2">
            <h4 className="font-display text-xl leading-[0.95] tracking-tight text-[#09090B] uppercase transition-colors group-hover:text-[#2563EB]">
              {project.title}
            </h4>
            <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[#09090B] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
          <p className="mt-2 font-sans text-xs leading-relaxed font-medium text-[#09090B]/80">
            {project.summary}
          </p>
          <p className="mt-2.5 rounded-2xl border-2 border-[#09090B] bg-[#EFF6FF] px-3 py-2 font-sans text-[11px] leading-relaxed font-semibold text-[#09090B]">
            {project.architecture}
          </p>
        </div>

        <div className="mt-4 flex flex-col gap-2.5 border-t-2 border-[#09090B] pt-3">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-[#09090B] bg-[#EFF6FF] px-2.5 py-0.5 font-sans text-[10px] font-extrabold tracking-wider text-[#09090B] uppercase"
              >
                {tech}
              </span>
            ))}
          </div>
          <div className="flex items-center justify-between gap-2 pt-0.5">
            <span className="font-mono text-[10px] font-bold text-[#09090B]/65">
              Click card for details
            </span>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1 rounded-full border-2 border-[#09090B] bg-[#A3E635] px-3 py-1 font-sans text-[11px] font-extrabold tracking-wider text-[#09090B] uppercase shadow-[3px_3px_0px_#09090B] transition hover:bg-[#2563EB] hover:text-white"
            >
              <GithubIcon className="h-3 w-3" />
              GitHub
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </div>
      </article>
    </motion.div>
  )
}

export function ShowcasePage() {
  const scrollBoxRef = useRef<HTMLDivElement>(null)
  const projectsRef = useRef<HTMLElement>(null)
  const skillsRef = useRef<HTMLElement>(null)
  const certsRef = useRef<HTMLElement>(null)
  const contactRef = useRef<HTMLElement>(null)

  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null)

  const scrollToTargetSection = useCallback((section: ShowcaseSection) => {
    const targetMap: Record<ShowcaseSection, HTMLElement | null> = {
      projects: projectsRef.current,
      skills: skillsRef.current,
      certifications: certsRef.current,
      contact: contactRef.current,
    }
    const targetEl = targetMap[section]
    if (targetEl && scrollBoxRef.current) {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  useEffect(() => {
    if (scrollCoordinator.pendingSection) {
      const target = scrollCoordinator.pendingSection
      scrollCoordinator.pendingSection = null
      requestAnimationFrame(() => scrollToTargetSection(target))
    }
    return scrollCoordinator.subscribeSection(scrollToTargetSection)
  }, [scrollToTargetSection])

  useEffect(() => {
    if (!selectedProject) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        setSelectedProject(null)
      }
    }
    document.addEventListener('keydown', onKeyDown, true)
    return () => document.removeEventListener('keydown', onKeyDown, true)
  }, [selectedProject])

  const handleWheel = (e: WheelEvent<HTMLDivElement>) => {
    const el = scrollBoxRef.current
    if (!el) return
    if (el.scrollTop <= 1 && e.deltaY < 0) {
      scrollCoordinator.nudgeScroll(e.deltaY)
    }
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="pointer-events-auto mx-auto flex h-full w-full max-w-7xl items-start justify-center px-6 pt-24 pb-4 will-change-transform md:px-8 md:pr-16 lg:pr-20"
    >
      <div
        ref={scrollBoxRef}
        onWheel={handleWheel}
        className="custom-scrollbar max-h-[calc(100vh-7.5rem)] w-full overflow-y-auto rounded-3xl border-2 border-[#09090B] bg-white/95 p-6 shadow-[8px_8px_0px_#09090B] sm:p-8"
      >
        <motion.div
          variants={sectionVariants}
          className="flex flex-col justify-between gap-3 border-b-2 border-[#09090B] pb-5 sm:flex-row sm:items-end"
        >
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#09090B] bg-[#A3E635] px-3 py-1 font-sans text-xs font-extrabold tracking-wider text-[#09090B] uppercase shadow-[2px_2px_0px_#09090B]">
              <Sparkles className="h-3 w-3 text-[#2563EB]" />
              Chapter 06 · Production Showcase
            </div>
            <h2 className="mt-2.5 font-display text-3xl leading-[0.95] tracking-tight text-[#09090B] uppercase sm:text-4xl">
              Featured Work, Technical Arsenal &amp; Certifications
            </h2>
            <p className="mt-2 max-w-2xl font-sans text-sm leading-relaxed font-medium text-[#09090B]/80">
              Five end-to-end AI, NLP, computer vision, and analytics engineering systems spanning 1.1M+
              records—click any folder card to inspect its architecture.
            </p>
          </div>
          <button
            type="button"
            onClick={() => scrollCoordinator.scrollToChapter(0)}
            className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border-2 border-[#09090B] bg-white px-4 py-2 font-sans text-xs font-extrabold tracking-wider text-[#09090B] uppercase shadow-[3px_3px_0px_#09090B] transition hover:-translate-y-0.5 hover:bg-[#A3E635] sm:self-auto"
          >
            <ArrowUp className="h-3.5 w-3.5 text-[#2563EB]" />
            Replay Story
          </button>
        </motion.div>

        {/* 5 GitHub Projects: 3-Column Top Row + 2-Column Centered Bottom Row */}
        <motion.section ref={projectsRef} variants={sectionVariants} className="mt-7 scroll-mt-4">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="flex items-center gap-2 font-display text-2xl leading-[0.95] tracking-tight text-[#09090B] uppercase">
              <Layers className="h-5 w-5 text-[#2563EB]" />
              5 End-to-End Projects
            </h3>
            <span className="font-sans text-xs font-extrabold tracking-wider text-[#09090B]/70 uppercase">
              Click a card for architecture
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {PROJECTS.slice(0, 3).map((project, idx) => (
              <ProjectFolderCard
                key={project.id}
                project={project}
                idx={idx}
                onSelect={setSelectedProject}
              />
            ))}
          </div>

          <div className="mx-auto mt-6 grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
            {PROJECTS.slice(3, 5).map((project, idx) => (
              <ProjectFolderCard
                key={project.id}
                project={project}
                idx={idx + 3}
                onSelect={setSelectedProject}
              />
            ))}
          </div>
        </motion.section>

        {/* Categorized Tech Stack Cards */}
        <motion.section ref={skillsRef} variants={sectionVariants} className="mt-9 scroll-mt-4">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 font-display text-2xl leading-[0.95] tracking-tight text-[#09090B] uppercase">
              <Cpu className="h-5 w-5 text-[#2563EB]" />
              Tech Stack &amp; Engineering Arsenal
            </h3>
            <span className="font-sans text-xs font-extrabold tracking-wider text-[#09090B]/70 uppercase">
              5 Categories · Production Tooling
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6">
            {SKILL_CATEGORIES.map((group, idx) => {
              const accent = NEO_ACCENTS[idx % NEO_ACCENTS.length] ?? NEO_ACCENTS[0]
              const spanClass = idx < 2 ? 'lg:col-span-3' : 'lg:col-span-2'
              return (
                <div key={group.category} className={`flex flex-col ${spanClass}`}>
                  <div className="flex items-end pl-3">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-t-xl border-2 border-b-0 border-[#09090B] px-3 py-1 font-sans text-[10px] font-extrabold tracking-wider uppercase ${accent.bg} ${accent.text}`}
                    >
                      0{idx + 1} · {group.category}
                    </span>
                  </div>
                  <div className="flex-1 rounded-tr-3xl rounded-b-3xl border-2 border-[#09090B] bg-[#EFF6FF] p-4 shadow-[4px_4px_0px_#09090B]">
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((tool, tIdx) => {
                        const iconAccent = NEO_ACCENTS[(idx + tIdx) % NEO_ACCENTS.length] ?? NEO_ACCENTS[0]
                        return (
                          <span
                            key={tool.name}
                            className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#09090B] bg-white py-1 pr-3 pl-1.5 font-sans text-xs font-extrabold tracking-wide text-[#09090B] transition-all hover:-translate-y-0.5 hover:bg-[#A3E635]"
                          >
                            <span
                              className={`flex h-5 min-w-5 items-center justify-center rounded-full border border-[#09090B] px-1 font-mono text-[9px] font-extrabold ${iconAccent.bg} ${iconAccent.text}`}
                            >
                              {tool.badge}
                            </span>
                            <span>{tool.name}</span>
                          </span>
                        )
                      })}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </motion.section>

        {/* 12 Certifications Grid */}
        <motion.section ref={certsRef} variants={sectionVariants} className="mt-9 scroll-mt-4">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="flex items-center gap-2 font-display text-2xl leading-[0.95] tracking-tight text-[#09090B] uppercase">
              <Award className="h-5 w-5 text-[#2563EB]" />
              Certifications &amp; Simulations (2024–2026)
            </h3>
            <span className="rounded-full border-2 border-[#09090B] bg-[#FEF08A] px-3 py-0.5 font-sans text-[11px] font-extrabold tracking-wider text-[#09090B] uppercase shadow-[2px_2px_0px_#09090B]">
              12 Verified Credentials
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {CERTIFICATIONS.map((cert, idx) => {
              const accent = NEO_ACCENTS[idx % NEO_ACCENTS.length] ?? NEO_ACCENTS[0]
              return (
                <div
                  key={cert.id}
                  className="flex flex-col overflow-hidden rounded-2xl border-2 border-[#09090B] bg-white shadow-[4px_4px_0px_#09090B] transition hover:-translate-y-0.5"
                >
                  <div
                    className={`flex items-center justify-between border-b-2 border-[#09090B] px-3 py-1 font-sans text-[9.5px] font-extrabold tracking-wider uppercase ${accent.bg} ${accent.text}`}
                  >
                    <span>{cert.domain}</span>
                    <span className="font-mono">{cert.year}</span>
                  </div>
                  <div className="flex items-start gap-2 p-3">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB]" />
                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-2 font-sans text-[11px] leading-snug font-extrabold text-[#09090B]">
                        {cert.title}
                      </p>
                      <p className="mt-1 truncate font-sans text-[10px] font-semibold text-[#09090B]/70">
                        {cert.issuer}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </motion.section>

        {/* High-Impact Electric Cobalt & Acid Lime Contact Footer */}
        <motion.footer
          ref={contactRef}
          variants={sectionVariants}
          className="mt-9 flex scroll-mt-4 flex-col items-start justify-between gap-4 rounded-3xl border-2 border-[#09090B] bg-[#2563EB] px-6 py-6 text-white shadow-[6px_6px_0px_#09090B] sm:flex-row sm:items-center"
        >
          <div className="flex items-center gap-4">
            <img
              src="/soham.png"
              alt="Soham Joshi"
              className="h-14 w-14 shrink-0 rounded-full border-2 border-[#09090B] bg-[#A3E635] object-cover object-top shadow-[3px_3px_0px_#09090B] sm:h-16 sm:w-16"
            />
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#09090B] bg-[#A3E635] px-3 py-0.5 font-sans text-[10px] font-extrabold tracking-wider text-[#09090B] uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-[#09090B]" />
                {PROFILE.statusBadge}
              </div>
              <div className="mt-2 font-display text-2xl leading-[0.95] tracking-tight text-white uppercase sm:text-3xl">
                Let&apos;s Turn Complex Data Into Strategic Decisions
              </div>
              <p className="mt-1 font-sans text-[11px] font-bold text-[#FEF08A]">
                {PROFILE.targetRolesLine}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#09090B] bg-[#A3E635] px-4 py-2 font-sans text-xs font-extrabold tracking-wider text-[#09090B] uppercase shadow-[3px_3px_0px_#09090B] transition hover:-translate-y-0.5 hover:bg-[#FEF08A]"
            >
              <Mail className="h-3.5 w-3.5 text-[#09090B]" />
              {PROFILE.email}
              <ArrowUpRight className="h-3.5 w-3.5 text-[#09090B]" />
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#09090B] bg-white px-3.5 py-2 font-sans text-xs font-extrabold tracking-wider text-[#09090B] uppercase shadow-[3px_3px_0px_#09090B] transition hover:bg-[#38BDF8]"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#09090B] bg-white px-3.5 py-2 font-sans text-xs font-extrabold tracking-wider text-[#09090B] uppercase shadow-[3px_3px_0px_#09090B] transition hover:bg-[#C7D2FE]"
            >
              <LinkedinIcon className="h-3.5 w-3.5" />
              LinkedIn
            </a>
          </div>
        </motion.footer>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#09090B]/45 p-4"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl border-2 border-[#09090B] bg-white p-6 shadow-[6px_6px_0px_#09090B] will-change-transform"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="font-sans text-[11px] font-extrabold tracking-wider text-[#2563EB] uppercase">
                    {selectedProject.category} · {selectedProject.scaleBadge}
                  </span>
                  <h3
                    id="project-modal-title"
                    className="mt-1 font-display text-2xl leading-[0.95] tracking-tight text-[#09090B] uppercase"
                  >
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  aria-label="Close project details"
                  onClick={() => setSelectedProject(null)}
                  className="rounded-full border-2 border-[#09090B] bg-[#A3E635] p-1.5 text-[#09090B] shadow-[2px_2px_0px_#09090B] transition hover:bg-[#2563EB] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-3 inline-flex rounded-full border-2 border-[#09090B] bg-[#38BDF8] px-3 py-1 font-sans text-xs font-extrabold tracking-wider text-[#09090B] uppercase">
                Key Benchmark: {selectedProject.metricBadge}
              </div>

              <p className="mt-4 font-sans text-sm leading-relaxed font-medium text-[#09090B]/85">
                {selectedProject.summary}
              </p>

              <div className="mt-4 rounded-2xl border-2 border-[#09090B] bg-[#EFF6FF] p-4">
                <div className="font-sans text-[10px] font-extrabold tracking-wider text-[#2563EB] uppercase">
                  System Architecture &amp; Pipeline
                </div>
                <p className="mt-1.5 font-sans text-xs leading-relaxed font-semibold text-[#09090B]">
                  {selectedProject.architecture}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {selectedProject.stack.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border-2 border-[#09090B] bg-[#C7D2FE] px-2.5 py-1 font-sans text-[11px] font-extrabold tracking-wider text-[#09090B] uppercase"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-end border-t-2 border-[#09090B] pt-4">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#09090B] bg-[#A3E635] px-4 py-2 font-sans text-xs font-extrabold tracking-wider text-[#09090B] uppercase shadow-[3px_3px_0px_#09090B] transition hover:bg-[#2563EB] hover:text-white"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  View Repository on GitHub
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
