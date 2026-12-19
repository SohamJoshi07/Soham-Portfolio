import { PortfolioScene } from './canvas/PortfolioScene'
import { ChapterDots } from './ui/ChapterDots'
import { Navbar } from './ui/Navbar'
import { StoryOverlay } from './ui/StoryOverlay'

export function DesktopPortfolio() {
  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#EFF6FF] font-sans text-[#09090B]">
      {/* Subtle 6% opacity architectural dot-grid across full-bleed Soft Ice-Blue canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.06]"
        style={{
          backgroundImage: 'radial-gradient(#09090B 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />
      <PortfolioScene />
      <Navbar />
      <ChapterDots />
      <StoryOverlay />
    </div>
  )
}
