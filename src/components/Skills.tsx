import { useState } from 'react'
import { motion } from 'framer-motion'
import { assetUrl } from '../data/project'

type SkillGroup = 'all' | 'iot' | 'web' | 'design' | 'infra-ai'

interface SkillItem {
  label: string
  group: Exclude<SkillGroup, 'all'>
  note: string
}

const skills: SkillItem[] = [
  { label: 'Arduino 🤖', group: 'iot', note: 'Sensors & robotics control' },
  { label: 'ESP32 ⚡', group: 'iot', note: 'Wi-Fi connected microcontrollers' },
  { label: 'IoT 🌐', group: 'iot', note: 'Hardware-to-cloud automation' },
  { label: 'EasyEDA & PCB 🛠️', group: 'iot', note: 'Schematic & PCB layout' },
  { label: 'PHP 🐘', group: 'web', note: 'Server-side web apps' },
  { label: 'Laravel 🔴', group: 'web', note: 'Full-stack MVC & QR flows' },
  { label: 'MySQL 🗄️', group: 'web', note: 'Relational database design' },
  { label: 'HTML & CSS 🎨', group: 'web', note: 'Responsive UI layouts' },
  { label: 'JavaScript 🌐', group: 'web', note: 'Interactive web experiences' },
  { label: 'React ⚛️', group: 'web', note: 'Modern SPA components' },
  { label: 'Affinity Illustrator ✏️', group: 'design', note: 'Vector mascots & branding' },
  { label: 'UI/UX Design 🖌️', group: 'design', note: 'Figma wireframes & systems' },
  { label: 'Networking & SysAdmin 🖥️', group: 'infra-ai', note: 'Network setup & Linux basics' },
  { label: 'Artificial Intelligence ✨', group: 'infra-ai', note: 'Applied AI & smart systems' },
  { label: 'Git & GitHub 🐙', group: 'web', note: 'Version control & collaboration' },
]

const tabs: { key: SkillGroup; label: string }[] = [
  { key: 'all', label: 'All Skills' },
  { key: 'iot', label: 'IoT & Embedded' },
  { key: 'web', label: 'Web Development' },
  { key: 'design', label: 'Graphic & UI/UX' },
  { key: 'infra-ai', label: 'Networking & AI' },
]

function Skills() {
  const [activeGroup, setActiveGroup] = useState<SkillGroup>('all')

  const visibleSkills =
    activeGroup === 'all' ? skills : skills.filter((s) => s.group === activeGroup)

  return (
    <section
      id="skills"
      className="relative py-20 sm:py-24 px-5 sm:px-8 overflow-hidden bg-gradient-to-b from-[#123c73] via-[#154582] to-[#0f3363]"
    >
      <div className="bg-glow-blob absolute top-16 right-0 w-72 h-72 sm:w-96 sm:h-96" />
      <div className="bg-glow-blob absolute bottom-0 -left-16 w-72 h-72 sm:w-96 sm:h-96" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, amount: 0.2 }}
        className="relative z-10 max-w-5xl mx-auto text-center"
      >
        <div className="inline-flex items-center gap-3 mb-3">
          <img src={assetUrl('photos/Star 1.png')} alt="" className="w-7 h-7 animate-twinkle" />
          <span className="font-display font-bold uppercase tracking-widest text-xs sm:text-sm text-[#ff9dcf]">
            Toolkit &amp; Focus Areas
          </span>
          <img src={assetUrl('photos/Star 1.png')} alt="" className="w-7 h-7 animate-twinkle" />
        </div>

        <h2 className="font-display font-bold text-4xl sm:text-5xl text-white mb-4 drop-shadow-[0_4px_0_#000]">
          Skills &amp; <span className="text-[#ff73b9]">Superpowers</span>
        </h2>
        <p className="text-blue-100/90 max-w-xl mx-auto text-sm sm:text-base mb-8">
          A mix of hardware tinkering, full-stack web engineering, visual storytelling, and systems exploration.
        </p>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-10">
          {tabs.map((tab) => {
            const active = activeGroup === tab.key
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveGroup(tab.key)}
                className={`px-4 py-2 rounded-full font-display font-semibold text-xs sm:text-sm border-2 border-black transition-all cursor-pointer ${
                  active
                    ? 'bg-[#ff73b9] text-black pop-shadow-sm -translate-y-0.5'
                    : 'bg-[#0e2d57] text-blue-100 hover:bg-[#194e94]'
                }`}
              >
                {tab.label}
              </button>
            )
          })}
        </div>

        {/* Skills Sticker Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
          {visibleSkills.map((skill) => (
            <motion.div
              key={skill.label}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              className="bg-[#0e2d57]/90 hover:bg-[#174a8a] border-2 border-black pop-shadow-sm rounded-2xl px-5 py-4 text-left flex items-center justify-between gap-3 transition-colors group"
            >
              <div>
                <p className="font-display font-bold text-base sm:text-lg text-white group-hover:text-[#ff8dc6] transition-colors">
                  {skill.label}
                </p>
                <p className="text-xs text-blue-200/80 mt-0.5">{skill.note}</p>
              </div>
              <span className="w-3 h-3 rounded-full bg-[#ff73b9] border border-black shrink-0" />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

export default Skills
