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
  { label: 'ESP32 & Arduino', group: 'iot', note: 'Sensors, MQTT, and embedded control' },
  { label: 'IoT Integration', group: 'iot', note: 'Device communication and web servers' },
  { label: 'EasyEDA & PCB', group: 'iot', note: 'Schematic and custom PCB layout' },
  { label: 'Serial Device Server', group: 'iot', note: 'USR-N510 field sensor connectivity' },
  { label: 'PHP & Laravel', group: 'web', note: 'Full-stack MVC and QR workflows' },
  { label: 'MySQL', group: 'web', note: 'Relational database design' },
  { label: 'HTML, CSS & JS', group: 'web', note: 'Responsive UI layouts' },
  { label: 'React & TypeScript', group: 'web', note: 'Modern SPA components' },
  { label: 'Git & GitHub', group: 'web', note: 'Version control and collaboration' },
  { label: 'Affinity Designer', group: 'design', note: 'Vector mascots and visual branding' },
  { label: 'Figma & UI/UX', group: 'design', note: 'Wireframes and control panel UI' },
  { label: 'Canva & ibisPaint', group: 'design', note: 'Social media and illustration assets' },
  { label: 'MikroTik RouterOS', group: 'infra-ai', note: 'MTCNA certified network setup' },
  { label: 'Linux & Servers', group: 'infra-ai', note: 'Server setup and administration' },
  { label: 'Computer Vision (CNN)', group: 'infra-ai', note: 'Deep learning image classification' },
  { label: 'PLC Fundamentals', group: 'infra-ai', note: 'Omron and Siemens basics' },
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
          <img src={assetUrl('photos/Star 1.png')} alt="" width={28} height={28} className="w-7 h-7 animate-twinkle" />
          <span className="font-display font-bold uppercase tracking-widest text-xs sm:text-sm text-[#ff9dcf]">
            Toolkit &amp; Focus Areas
          </span>
          <img src={assetUrl('photos/Star 1.png')} alt="" width={28} height={28} className="w-7 h-7 animate-twinkle" />
        </div>

        <h2 className="font-display font-bold text-4xl sm:text-5xl text-white mb-4 drop-shadow-[0_4px_0_#000]">
          Skills &amp; <span className="text-[#ff73b9]">Tools</span>
        </h2>
        <p className="text-blue-100/90 max-w-xl mx-auto text-sm sm:text-base mb-8">
          A mix of hardware integration, industrial networking, web development, computer vision, and visual design.
        </p>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-10">
          {tabs.map((tab) => {
            const active = activeGroup === tab.key
            return (
              <button
                key={tab.key}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveGroup(tab.key)}
                className={`min-h-[44px] px-4 py-2 rounded-full font-display font-semibold text-xs sm:text-sm border-2 border-black transition-all ${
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

        {/* Skills Grid */}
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
              <span className="w-3 h-3 rounded-full bg-[#ff73b9] border border-black shrink-0" aria-hidden="true" />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

export default Skills
