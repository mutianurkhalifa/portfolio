import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const links = [
  { id: 'hero', label: 'TV Home', icon: '📺' },
  { id: 'about', label: 'About', icon: '👩🏻' },
  { id: 'skills', label: 'Skills', icon: '⚡' },
  { id: 'projects', label: 'Lockers', icon: '🩷' },
  { id: 'contact', label: 'Contact', icon: '✉️' },
]

function FloatingDock() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 380)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.25 }}
          aria-label="Quick section navigation"
          className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 px-2.5 py-2 rounded-full bg-[#0b274d]/92 backdrop-blur-md border-2 border-black pop-shadow flex items-center gap-1 sm:gap-1.5 max-w-[95vw] overflow-x-auto"
        >
          {links.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollTo(item.id)}
              className="px-3 sm:px-3.5 py-1.5 rounded-full font-display font-bold text-xs text-blue-100 hover:bg-[#ff73b9] hover:text-black transition-colors whitespace-nowrap flex items-center gap-1.5 cursor-pointer"
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </motion.nav>
      )}
    </AnimatePresence>
  )
}

export default FloatingDock
