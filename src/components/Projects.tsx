import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { assetUrl, projects, type Project } from '../data/project'
import type { ProjectCategory } from '../App'

interface ProjectsProps {
  selectedCategory?: ProjectCategory
  onCategoryChange?: (category: ProjectCategory) => void
}

const filters: { key: ProjectCategory; label: string }[] = [
  { key: 'all', label: 'All Lockers' },
  { key: 'iot', label: 'IoT & Embedded' },
  { key: 'web', label: 'Web Development' },
  { key: 'design', label: 'Graphic Design' },
  { key: 'infra-ai', label: 'Networking & AI' },
]

function ProjectLocker({
  project,
  isOpen,
  onToggle,
  onInspect,
}: {
  project: Project
  isOpen: boolean
  onToggle: () => void
  onInspect: () => void
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      viewport={{ once: true, amount: 0.15 }}
      className="flex flex-col items-center w-full max-w-[320px] mx-auto"
    >
      {/* Locker Frame */}
      <div className="relative w-full aspect-[327/900] select-none">
        <AnimatePresence mode="wait" initial={false}>
          {!isOpen ? (
            <motion.div
              key="closed"
              initial={{ opacity: 0.7, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.6, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              onClick={onToggle}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  onToggle()
                }
              }}
              aria-expanded={false}
              aria-label={`Open locker for ${project.title}`}
              className="relative w-full h-full cursor-pointer group"
            >
              <img
                src={assetUrl('photos/Desain tanpa judul-3.png')}
                alt={`${project.title} closed locker`}
                className="w-full h-full object-contain object-bottom drop-shadow-[0_18px_28px_rgba(0,0,0,0.45)] group-hover:-translate-y-1 transition-transform duration-300"
              />

              {/* Locker Top Nameplate Tag — positioned neatly above the silver lock */}
              <div className="absolute left-[13%] right-[13%] top-[19%] bg-white border-2 border-black pop-shadow-sm rounded-2xl p-3 text-left group-hover:scale-[1.03] transition-transform duration-200">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="bg-[#123c73] text-white font-display font-bold text-[10px] px-2.5 py-0.5 rounded-full border border-black">
                    {project.lockerCode}
                  </span>
                  <span className="text-[11px] font-bold text-slate-600">{project.year}</span>
                </div>
                <h3 className="font-display font-bold text-black text-sm sm:text-base leading-snug mb-0.5 line-clamp-1">
                  {project.title}
                </h3>
                <p className="text-[11px] font-semibold text-[#d63384]">
                  {project.domainLabel}
                </p>
              </div>

              {/* Lower Door Sticker / Prompt — positioned cleanly between the lock and bottom vents */}
              <div className="absolute left-[14%] right-[14%] top-[51.5%] flex flex-col items-center gap-2 pointer-events-none">
                <div className="flex flex-wrap justify-center gap-1">
                  {project.tools.slice(0, 3).map((tool) => (
                    <span
                      key={tool}
                      className="bg-white/95 text-black font-semibold text-[10px] px-2 py-0.5 rounded-full border border-black"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
                <span className="mt-0.5 inline-flex items-center gap-1.5 bg-[#ff73b9] group-hover:bg-[#ff94ca] text-black font-display font-bold text-xs px-3.5 py-1.5 rounded-full border-2 border-black pop-shadow-sm transition-colors">
                  Tap to Open 🔓
                </span>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ opacity: 0.75, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.6, scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              className="relative w-full h-full"
            >
              <img
                src={assetUrl('photos/Desain tanpa judul-4.png')}
                alt={`${project.title} open locker`}
                className="w-full h-full object-contain object-bottom drop-shadow-[0_20px_32px_rgba(0,0,0,0.5)]"
              />

              {/* Clickable left open door edge to close */}
              <button
                type="button"
                onClick={onToggle}
                title="Close locker"
                aria-label={`Close locker for ${project.title}`}
                className="absolute left-0 top-0 bottom-0 w-[30%] cursor-pointer z-20"
              />

              {/* Top Tiny Shelf Badge */}
              <div className="absolute left-[34%] right-[8%] top-[6.5%] h-[5%] flex items-center justify-between px-1">
                <span className="bg-white text-black font-display font-bold text-[10px] px-2 py-0.5 rounded-full border border-black shadow-xs">
                  {project.lockerCode} · {project.year}
                </span>
                <button
                  type="button"
                  onClick={onToggle}
                  className="bg-white/90 hover:bg-white text-black font-bold text-[10px] px-2 py-0.5 rounded-full border border-black cursor-pointer"
                >
                  Close ✕
                </button>
              </div>

              {/* Upper Shelf Compartment: Project Cover Polaroid with cute washi tape */}
              <div className="absolute left-[33.5%] right-[7.5%] top-[14%] h-[42.5%] flex flex-col justify-between p-2">
                <div
                  onClick={onInspect}
                  className="relative w-full flex-1 bg-white rounded-xl border-2 border-black pop-shadow-sm p-1.5 flex flex-col cursor-pointer group overflow-visible"
                >
                  <span
                    aria-hidden="true"
                    className="w-10 h-3 bg-[#ff9dcf]/90 border border-black/40 -rotate-3 absolute -top-1.5 left-1/2 -translate-x-1/2 z-10 rounded-[2px]"
                  />
                  <div className="w-full flex-1 rounded-lg overflow-hidden bg-pink-50 border border-black/15">
                    <img
                      src={project.coverPoster || project.cover}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="pt-1.5 pb-0.5 px-1 flex items-center justify-between gap-1">
                    <span className="font-display font-bold text-[11px] text-black truncate">
                      {project.shortTitle}
                    </span>
                    <span className="text-[10px] font-bold text-[#d63384] shrink-0">
                      {project.type.includes('Group') ? 'Team' : 'Solo'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Lower Shelf Compartment: Summary, Tools & Inspect CTA */}
              <div className="absolute left-[33.5%] right-[7.5%] top-[60.5%] bottom-[8.5%] p-2 flex flex-col justify-between">
                <div className="bg-white/95 rounded-xl border-2 border-black pop-shadow-sm p-2.5 flex-1 flex flex-col justify-between text-left overflow-hidden">
                  <div>
                    <p className="font-display font-bold text-xs text-black leading-tight mb-1 line-clamp-1">
                      {project.title}
                    </p>
                    <p className="text-[10px] text-slate-600 leading-snug line-clamp-4 mb-2">
                      {project.summary}
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {project.tools.slice(0, 3).map((tool) => (
                        <span
                          key={tool}
                          className="bg-[#ffe1f0] text-black font-semibold text-[9px] px-1.5 py-0.5 rounded-full border border-black"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={onInspect}
                    className="mt-2 w-full py-1.5 px-2.5 rounded-full bg-[#123c73] hover:bg-[#195096] text-white font-display font-bold text-[11px] border-2 border-black shadow-[2px_2px_0px_#000] active:translate-y-0.5 transition-all cursor-pointer flex items-center justify-center gap-1"
                  >
                    Inspect Project →
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

function Projects({ selectedCategory, onCategoryChange }: ProjectsProps) {
  const navigate = useNavigate()
  const [localCategory, setLocalCategory] = useState<ProjectCategory>('all')
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({ socker: true })

  const activeCategory = selectedCategory ?? localCategory

  const setCategory = (cat: ProjectCategory) => {
    if (onCategoryChange) {
      onCategoryChange(cat)
    } else {
      setLocalCategory(cat)
    }
  }

  const filteredProjects =
    activeCategory === 'all'
      ? projects
      : projects.filter((p) => p.category === activeCategory)

  const allOpen =
    filteredProjects.length > 0 && filteredProjects.every((p) => openIds[p.id])

  const toggleLocker = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const toggleAll = () => {
    const nextState: Record<string, boolean> = { ...openIds }
    filteredProjects.forEach((p) => {
      nextState[p.id] = !allOpen
    })
    setOpenIds(nextState)
  }

  return (
    <section
      id="projects"
      className="relative py-20 sm:py-28 px-5 sm:px-8 overflow-hidden bg-gradient-to-b from-[#0f3363] via-[#133e76] to-[#123c73]"
    >
      <div className="bg-glow-blob absolute top-10 -left-24 w-80 h-80 sm:w-[400px] sm:h-[400px]" />
      <div className="bg-glow-blob absolute bottom-10 -right-24 w-80 h-80 sm:w-[420px] sm:h-[420px]" />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header (MY PRoJECTS wordmark matching MacBook Air - 7) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <div className="flex justify-center items-center gap-3 mb-4">
            <img
              src={assetUrl('photos/Star 1.png')}
              alt=""
              className="w-8 sm:w-11 h-auto animate-twinkle hidden sm:block"
            />
            <img
              src={assetUrl('photos/fontbolt-11.png')}
              alt="MY PRoJECTS"
              className="w-[260px] sm:w-[400px] md:w-[460px] h-auto select-none drop-shadow-[0_10px_18px_rgba(0,0,0,0.4)]"
            />
            <img
              src={assetUrl('photos/Star 1.png')}
              alt=""
              className="w-8 sm:w-11 h-auto animate-twinkle hidden sm:block"
              style={{ animationDelay: '0.8s' }}
            />
          </div>

          <p className="text-blue-100 text-sm sm:text-base max-w-xl mx-auto mb-7">
            Each project is stored inside its own pink locker —{' '}
            <span className="text-[#ff9dcf] font-semibold">tap any locker door to open it</span>,
            peek inside, and inspect the full engineering &amp; design journey!
          </p>

          {/* Filter Bar + Open/Close All */}
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {filters.map((filter) => {
              const active = activeCategory === filter.key
              return (
                <button
                  key={filter.key}
                  type="button"
                  onClick={() => setCategory(filter.key)}
                  className={`px-4 py-2 rounded-full font-display font-semibold text-xs sm:text-sm border-2 border-black transition-all cursor-pointer ${
                    active
                      ? 'bg-[#ff73b9] text-black pop-shadow-sm -translate-y-0.5'
                      : 'bg-[#0e2d57] text-blue-100 hover:bg-[#194e94]'
                  }`}
                >
                  {filter.label}
                </button>
              )
            })}

            <button
              type="button"
              onClick={toggleAll}
              className="px-4 py-2 rounded-full font-display font-semibold text-xs sm:text-sm bg-white text-[#123c73] hover:bg-blue-50 border-2 border-black pop-shadow-sm transition-all cursor-pointer"
            >
              {allOpen ? 'Close All Lockers 🔒' : 'Open All Lockers 🔓'}
            </button>
          </div>
        </motion.div>

        {/* Interactive Pink Lockers Grid */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12 items-end justify-items-center">
            {filteredProjects.map((project) => (
              <ProjectLocker
                key={project.id}
                project={project}
                isOpen={!!openIds[project.id]}
                onToggle={() => toggleLocker(project.id)}
                onInspect={() => navigate(`/project/${project.id}`)}
              />
            ))}
          </div>
        ) : (
          <div className="max-w-lg mx-auto bg-[#0e2d57]/90 border-2 border-black pop-shadow rounded-3xl p-8 text-center">
            <p className="text-3xl mb-3">🔐</p>
            <h3 className="font-display font-bold text-xl text-white mb-2">
              Locker Slot Reserved!
            </h3>
            <p className="text-blue-100/90 text-sm leading-relaxed mb-5">
              I&apos;m currently exploring and documenting new projects in{' '}
              <span className="text-[#ff9dcf] font-semibold">
                Networking, System Administration &amp; Artificial Intelligence
              </span>
              . Stay tuned for upcoming builds!
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-5 py-2 rounded-full bg-[#ff73b9] text-black font-display font-bold text-xs sm:text-sm border-2 border-black pop-shadow-sm cursor-pointer"
              >
                Explore Skills ⚡
              </button>
              <button
                type="button"
                onClick={() => setCategory('all')}
                className="px-5 py-2 rounded-full bg-white text-[#123c73] font-display font-bold text-xs sm:text-sm border-2 border-black pop-shadow-sm cursor-pointer"
              >
                Show All Lockers
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default Projects
