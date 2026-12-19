import { useEffect, useState } from 'react'

export type ShowcaseSection = 'projects' | 'skills' | 'certifications' | 'contact'

export interface ScrollUIState {
  activeChapter: number
  visibleChapter: number | null
  direction: 1 | -1
}

type Listener = () => void
type ProgressListener = (progress: number) => void

const TOTAL_CHAPTERS = 7
const TRANSITION_VISIBLE_THRESHOLD = 0.42

class ScrollCoordinator {
  public offset = 0
  public rawChapter = 0
  public scrollEl: HTMLElement | null = null
  public isMobile = false
  public pendingSection: ShowcaseSection | null = null
  private sectionListeners = new Set<(section: ShowcaseSection) => void>()
  private progressListeners = new Set<ProgressListener>()

  private state: ScrollUIState = {
    activeChapter: 0,
    visibleChapter: 0,
    direction: 1,
  }

  private listeners = new Set<Listener>()
  private animFrameId: number | null = null
  private jumpTarget: number | null = null
  private lastEmittedProgress = -1

  public getState(): ScrollUIState {
    return this.state
  }

  public subscribe(listener: Listener): () => void {
    this.listeners.add(listener)
    return () => {
      this.listeners.delete(listener)
    }
  }

  public subscribeProgress(listener: ProgressListener): () => void {
    this.progressListeners.add(listener)
    listener(this.offset)
    return () => {
      this.progressListeners.delete(listener)
    }
  }

  private emit(): void {
    for (const listener of this.listeners) {
      listener()
    }
  }

  public updateFromFrame(nextOffset: number): void {
    const clamped = Math.max(0, Math.min(1, nextOffset))
    const prevRaw = this.rawChapter
    this.offset = clamped
    this.rawChapter = clamped * (TOTAL_CHAPTERS - 1)

    // Update DOM progress bar directly without React re-render
    if (Math.abs(clamped - this.lastEmittedProgress) >= 0.002) {
      this.lastEmittedProgress = clamped
      for (const listener of this.progressListeners) {
        listener(clamped)
      }
    }

    const nearest = Math.max(
      0,
      Math.min(TOTAL_CHAPTERS - 1, Math.round(this.rawChapter)),
    )
    const distFromNearest = Math.abs(this.rawChapter - nearest)

    let nextVisible: number | null = null
    if (this.jumpTarget !== null) {
      if (Math.abs(this.rawChapter - this.jumpTarget) < 0.28) {
        nextVisible = this.jumpTarget
        this.jumpTarget = null
      } else {
        nextVisible = null
      }
    } else {
      nextVisible = distFromNearest <= TRANSITION_VISIBLE_THRESHOLD ? nearest : null
    }

    const delta = this.rawChapter - prevRaw
    const nextDirection: 1 | -1 =
      Math.abs(delta) > 0.0005 ? (delta >= 0 ? 1 : -1) : this.state.direction

    // Guard React state emission: only trigger when discrete chapter or card visibility changes
    if (
      nearest !== this.state.activeChapter ||
      nextVisible !== this.state.visibleChapter
    ) {
      this.state = {
        activeChapter: nearest,
        visibleChapter: nextVisible,
        direction: nextDirection,
      }
      this.emit()
    }
  }

  public scrollToChapter(index: number): void {
    const el = this.scrollEl
    const clampedIndex = Math.max(0, Math.min(TOTAL_CHAPTERS - 1, index))
    if (!el) return

    const maxScroll = el.scrollHeight - el.clientHeight
    if (maxScroll <= 0) return

    const targetTop = (clampedIndex / (TOTAL_CHAPTERS - 1)) * maxScroll
    const startTop = el.scrollTop
    const distance = targetTop - startTop

    if (Math.abs(distance) < 4) {
      this.jumpTarget = null
      if (
        this.state.activeChapter !== clampedIndex ||
        this.state.visibleChapter !== clampedIndex
      ) {
        this.state = {
          ...this.state,
          activeChapter: clampedIndex,
          visibleChapter: clampedIndex,
        }
        this.emit()
      }
      return
    }

    if (this.animFrameId !== null) {
      cancelAnimationFrame(this.animFrameId)
      this.animFrameId = null
    }

    const chapterDelta = Math.abs(clampedIndex - this.rawChapter)
    this.jumpTarget = chapterDelta > 1.1 ? clampedIndex : null

    const nextDirection: 1 | -1 = distance >= 0 ? 1 : -1
    if (this.jumpTarget !== null && this.state.visibleChapter !== null) {
      this.state = {
        ...this.state,
        direction: nextDirection,
        visibleChapter: null,
      }
      this.emit()
    }

    const duration = Math.min(1050, Math.max(450, chapterDelta * 240))
    const startTime = performance.now()

    const step = (now: number) => {
      const elapsed = now - startTime
      const t = Math.min(1, elapsed / duration)
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
      el.scrollTop = startTop + distance * eased

      if (t < 1) {
        this.animFrameId = requestAnimationFrame(step)
      } else {
        this.animFrameId = null
        this.jumpTarget = null
      }
    }

    this.animFrameId = requestAnimationFrame(step)
  }

  public subscribeSection(listener: (section: ShowcaseSection) => void): () => void {
    this.sectionListeners.add(listener)
    return () => {
      this.sectionListeners.delete(listener)
    }
  }

  public scrollToShowcaseSection(section: ShowcaseSection): void {
    this.pendingSection = section
    if (this.state.visibleChapter === 6) {
      for (const listener of this.sectionListeners) {
        listener(section)
      }
      this.pendingSection = null
    } else {
      this.scrollToChapter(6)
    }
  }

  public nudgeScroll(deltaY: number): void {
    const el = this.scrollEl
    if (!el) return
    if (this.animFrameId !== null) {
      cancelAnimationFrame(this.animFrameId)
      this.animFrameId = null
      this.jumpTarget = null
    }
    el.scrollTop += deltaY
  }
}

export const scrollCoordinator = new ScrollCoordinator()

export function useChapterUIState(): ScrollUIState {
  const [snapshot, setSnapshot] = useState<ScrollUIState>(() =>
    scrollCoordinator.getState(),
  )

  useEffect(() => {
    return scrollCoordinator.subscribe(() => {
      setSnapshot(scrollCoordinator.getState())
    })
  }, [])

  return snapshot
}
