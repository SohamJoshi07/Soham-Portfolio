import { useEffect, useState } from 'react'
import { DesktopPortfolio } from './components/DesktopPortfolio'
import { MobilePortfolio } from './components/MobilePortfolio'

export function App() {
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false,
  )

  useEffect(() => {
    const onResize = () => {
      setIsMobile(window.innerWidth < 768)
    }
    window.addEventListener('resize', onResize, { passive: true })
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return isMobile ? <MobilePortfolio /> : <DesktopPortfolio />
}

export default App
