import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { assetUrl, SITE_CONFIG } from '../data/project'
import type { ProjectCategory } from '../App'

interface HeroProps {
  onSelectDomain?: (domain: ProjectCategory) => void
}

interface CloudConfig {
  label: string
  delay: number
  target: 'skills' | 'projects'
  filter?: Exclude<ProjectCategory, 'all'>
  offsetClass?: string
}

const topClouds: CloudConfig[] = [
  {
    label: 'Networking & System Administration',
    delay: 0,
    target: 'skills',
    offsetClass: 'lg:-translate-y-1',
  },
  {
    label: 'IoT & Embedded Systems',
    delay: 0.4,
    target: 'projects',
    filter: 'iot',
    offsetClass: 'lg:translate-y-3',
  },
  {
    label: 'Web Development',
    delay: 0.8,
    target: 'projects',
    filter: 'web',
    offsetClass: 'lg:-translate-y-1',
  },
]

const bottomClouds: CloudConfig[] = [
  {
    label: 'Artificial Intelligence',
    delay: 0.5,
    target: 'skills',
  },
  {
    label: 'Graphic Design',
    delay: 1.0,
    target: 'projects',
    filter: 'design',
  },
]

function CloudButton({
  cloud,
  onClick,
}: {
  cloud: CloudConfig
  onClick: () => void
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.55, delay: cloud.delay * 0.25 }}
      whileHover={{ scale: 1.06, y: -5 }}
      whileTap={{ scale: 0.97 }}
      style={{ animationDelay: `${cloud.delay}s` }}
      className={`relative w-full max-w-[260px] xl:max-w-[300px] aspect-[1100/584] flex items-center justify-center cursor-pointer animate-float-slow ${cloud.offsetClass ?? ''}`}
      title={`Explore ${cloud.label}`}
    >
      <img
        src={assetUrl('photos/Group 14.png')}
        alt=""
        className="w-full h-full object-contain select-none drop-shadow-[0_10px_18px_rgba(0,0,0,0.35)]"
      />
      <span className="cloud-label absolute inset-0 flex items-center justify-center pt-5 px-7 text-center text-xs sm:text-sm xl:text-[15px] font-bold leading-snug">
        {cloud.label}
      </span>
    </motion.button>
  )
}

function Hero({ onSelectDomain }: HeroProps) {
  const handleCloudClick = (
    target: 'skills' | 'projects',
    filter?: Exclude<ProjectCategory, 'all'>
  ) => {
    if (filter && onSelectDomain) {
      onSelectDomain(filter)
    }
    document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full flex flex-col justify-between items-center overflow-hidden bg-gradient-to-b from-[#164582] via-[#123c73] to-[#0f3363]"
    >
      {/* Background Texture + Edge-to-Edge Atmospheric Glow Blobs */}
      <div className="bg-dot-pattern absolute inset-0 opacity-45 pointer-events-none" />
      <div className="bg-glow-blob absolute -top-16 -left-16 w-96 h-96 sm:w-[480px] sm:h-[480px]" />
      <div className="bg-glow-blob absolute -top-16 -right-16 w-96 h-96 sm:w-[480px] sm:h-[480px]" />
      <div className="bg-glow-blob absolute -bottom-20 -left-16 w-96 h-96 sm:w-[460px] sm:h-[460px]" />
      <div className="bg-glow-blob absolute -bottom-20 -right-16 w-96 h-96 sm:w-[480px] sm:h-[480px]" />

      {/* Center Radial Spotlight behind PoRTFoLIo */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[300px] rounded-full bg-white/15 blur-3xl pointer-events-none" />

      {/* Main Content — Full Width inside CRT TV Safe Margin so edges are never empty */}
      <div className="relative z-10 w-full flex-1 flex flex-col justify-between px-7 sm:px-12 md:px-16 lg:px-20 py-7 sm:py-9 gap-3">
        {/* Top Retro TV Broadcast HUD Bar (Edge-to-Edge) */}
        <div className="w-full flex flex-wrap items-start justify-between gap-4 text-[10px] sm:text-xs font-display tracking-wide text-blue-100/90 uppercase">
          <div className="text-left leading-tight">
            <p className="font-bold text-white">Mutia Nur Khalifa</p>
            <p className="text-[#ff9dcf] text-[10px]">(IOT · WEB · GRAPHIC DESIGN)</p>
          </div>

          <div className="hidden md:flex items-center gap-2.5 bg-[#0b274d]/85 border-2 border-black pop-shadow-sm rounded-full px-4 py-1 text-[11px] font-semibold">
            <span className="inline-flex items-center gap-1.5 text-[#ff5c8a] font-bold">
              <span className="w-2 h-2 rounded-full bg-[#ff3b73] animate-ping" />
              REC
            </span>
            <span className="text-blue-200/60">|</span>
            <span className="text-white">CH-01</span>
            <span className="text-blue-200/60">·</span>
            <span className="text-blue-100">POLMAN BANDUNG</span>
          </div>

          <div className="text-right leading-tight">
            <p className="font-bold text-white">Say Hello</p>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="text-[#ff9dcf] hover:text-white transition-colors lowercase text-[11px]"
            >
              ({SITE_CONFIG.email})
            </a>
          </div>
        </div>

        {/* Top Row: 3 Floating Clouds spread edge-to-edge inside TV screen */}
        <div className="hidden lg:flex items-start justify-between gap-6 w-full px-2 xl:px-6">
          {topClouds.map((cloud) => (
            <CloudButton
              key={cloud.label}
              cloud={cloud}
              onClick={() => handleCloudClick(cloud.target, cloud.filter)}
            />
          ))}
        </div>

        {/* Centerpiece Row: Full-width 3-column symmetric layout so left/right sides are richly filled & nothing overlaps */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="relative w-full flex flex-col items-center text-center my-auto py-1"
        >
          <div className="w-full grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-center gap-4 sm:gap-6">
            {/* Left Column: Full-size Left Star + Subtle Accent */}
            <div className="hidden sm:flex items-start justify-end pr-2 md:pr-6 -mt-8 md:-mt-12">
              <img
                src={assetUrl('photos/Star 1.png')}
                alt=""
                className="w-16 md:w-20 lg:w-24 h-auto animate-twinkle select-none pointer-events-none drop-shadow-[0_8px_16px_rgba(0,0,0,0.35)]"
              />
            </div>

            {/* Center Column: PoRTFoLIo + By MuTia NuR KHaLiFa */}
            <div className="flex flex-col items-center">
              <img
                src={assetUrl('photos/fontbolt-8.png')}
                alt="PoRTFoLIo"
                className="w-[250px] sm:w-[390px] md:w-[480px] xl:w-[530px] h-auto select-none drop-shadow-[0_12px_22px_rgba(0,0,0,0.35)]"
              />

              <div className="flex items-center justify-center gap-2 sm:gap-3 mt-2">
                <img
                  src={assetUrl('photos/fontbolt-7.png')}
                  alt="By"
                  className="w-7 sm:w-10 md:w-12 h-auto select-none"
                />
                <img
                  src={assetUrl('photos/fontbolt-4.png')}
                  alt="MuTia NuR KHaLiFa"
                  className="w-[195px] sm:w-[300px] md:w-[370px] xl:w-[410px] h-auto select-none"
                />
              </div>
            </div>

            {/* Right Column: Cartoon Mutia (Group 15.png) + Full-size Right Star completely clear */}
            <div className="hidden sm:flex items-end justify-start pl-1 md:pl-4 gap-4 md:gap-8">
              <motion.div
                whileHover={{ rotate: [-3, 4, -2, 0], y: -5 }}
                transition={{ duration: 0.4 }}
                className="relative group cursor-pointer shrink-0 -mt-6"
              >
                <img
                  src={assetUrl('photos/Group 15.png')}
                  alt="Mutia cartoon character"
                  className="w-20 md:w-24 xl:w-28 h-auto animate-float-gentle drop-shadow-[0_8px_14px_rgba(0,0,0,0.45)] select-none"
                />
                <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white text-black font-display font-bold text-xs px-3 py-1 rounded-full border-2 border-black pop-shadow-sm pointer-events-none">
                  Hi! Welcome ✨
                </span>
              </motion.div>

              <img
                src={assetUrl('photos/Star 1.png')}
                alt=""
                className="w-16 md:w-20 lg:w-24 h-auto translate-y-6 md:translate-y-8 animate-twinkle select-none pointer-events-none drop-shadow-[0_8px_16px_rgba(0,0,0,0.35)] shrink-0"
                style={{ animationDelay: '1.1s' }}
              />
            </div>
          </div>

          {/* Mobile Cartoon Avatar + Stars (visible on xs screens) */}
          <div className="sm:hidden flex items-center justify-center gap-5 mt-4">
            <img
              src={assetUrl('photos/Star 1.png')}
              alt=""
              className="w-12 h-auto animate-twinkle select-none pointer-events-none"
            />
            <img
              src={assetUrl('photos/Group 15.png')}
              alt="Mutia cartoon character"
              className="w-18 h-auto animate-float-gentle drop-shadow-[0_8px_14px_rgba(0,0,0,0.45)] select-none"
            />
            <img
              src={assetUrl('photos/Star 1.png')}
              alt=""
              className="w-12 h-auto animate-twinkle select-none pointer-events-none"
              style={{ animationDelay: '1.1s' }}
            />
          </div>

          {/* Dynamic Role Pill */}
          <div className="mt-5 bg-[#0b274d]/90 backdrop-blur-sm border-2 border-black pop-shadow-sm rounded-full px-5 py-1.5 inline-flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff73b9] animate-pulse shrink-0" />
            <TypeAnimation
              sequence={[
                'Industrial Informatics Student 🎓',
                2000,
                'IoT, Web & Product Designer 🌸',
                2000,
                'Politeknik Manufaktur Bandung ⚙️',
                2000,
              ]}
              wrapper="p"
              speed={50}
              repeat={Infinity}
              className="font-display text-xs sm:text-sm font-medium text-blue-100"
            />
          </div>

          {/* TV Channel Control Buttons */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => {
                onSelectDomain?.('all')
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="px-4 sm:px-5 py-2 rounded-2xl bg-[#ff73b9] hover:bg-[#ff8ac5] text-black font-display font-bold text-xs sm:text-sm border-2 border-black pop-shadow hover:-translate-y-0.5 active:translate-y-0.5 transition-all cursor-pointer inline-flex items-center gap-2"
            >
              <span className="bg-black text-[#ff73b9] text-[10px] px-1.5 py-0.5 rounded-md font-mono">CH 04</span>
              <span>Open My Lockers 🔓</span>
            </button>
            <button
              type="button"
              onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-4 sm:px-5 py-2 rounded-2xl bg-white hover:bg-blue-50 text-[#123c73] font-display font-bold text-xs sm:text-sm border-2 border-black pop-shadow hover:-translate-y-0.5 active:translate-y-0.5 transition-all cursor-pointer inline-flex items-center gap-2"
            >
              <span className="bg-[#123c73] text-white text-[10px] px-1.5 py-0.5 rounded-md font-mono">CH 02</span>
              <span>About Me ✨</span>
            </button>
            <button
              type="button"
              onClick={() => document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-4 sm:px-5 py-2 rounded-2xl bg-[#0e2d57] hover:bg-[#194e94] text-white font-display font-bold text-xs sm:text-sm border-2 border-black pop-shadow hover:-translate-y-0.5 active:translate-y-0.5 transition-all cursor-pointer inline-flex items-center gap-2"
            >
              <span className="bg-[#ff73b9] text-black text-[10px] px-1.5 py-0.5 rounded-md font-mono">CH 03</span>
              <span>Skills ⚡</span>
            </button>
          </div>

          {/* Mobile / Tablet Cloud Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 lg:hidden w-full max-w-xl mt-6">
            {[...topClouds, ...bottomClouds].map((cloud) => (
              <CloudButton
                key={cloud.label}
                cloud={cloud}
                onClick={() => handleCloudClick(cloud.target, cloud.filter)}
              />
            ))}
          </div>
        </motion.div>

        {/* Bottom Row: 2 Floating Clouds spread edge-to-edge + Scroll Cue (Desktop) */}
        <div className="hidden lg:flex items-end justify-between gap-6 w-full px-2 xl:px-6">
          <CloudButton
            cloud={bottomClouds[0]}
            onClick={() => handleCloudClick(bottomClouds[0].target, bottomClouds[0].filter)}
          />
          <button
            type="button"
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            className="mb-3 px-4 py-1.5 rounded-full bg-[#0b274d]/85 hover:bg-[#ff73b9] hover:text-black text-blue-100 font-display text-xs font-semibold border border-white/25 hover:border-black transition-all cursor-pointer animate-bounce"
          >
            Scroll to explore ↓
          </button>
          <CloudButton
            cloud={bottomClouds[1]}
            onClick={() => handleCloudClick(bottomClouds[1].target, bottomClouds[1].filter)}
          />
        </div>

        {/* Bottom Retro TV Broadcast HUD Bar (Edge-to-Edge) */}
        <div className="w-full flex flex-wrap items-center justify-between gap-3 pt-1 text-[10px] sm:text-xs font-display tracking-wide text-blue-100/90 uppercase">
          <div className="text-left leading-tight">
            <p className="font-bold text-white">PORTFOLIO</p>
            <p className="text-blue-200/80 text-[10px]">2026 UPDATE</p>
          </div>

          <div className="px-4 py-1 rounded-full border-2 border-[#ff73b9] bg-[#0b274d]/80 text-[#ff8dc6] font-bold tracking-wider text-[11px] sm:text-xs">
            MUTIA NUR KHALIFA
          </div>

          <div className="text-right leading-tight">
            <p className="font-bold text-white">GITHUB · LINKEDIN</p>
            <a
              href={SITE_CONFIG.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#ff9dcf] hover:text-white transition-colors lowercase text-[11px]"
            >
              @mutianurkhalifa
            </a>
          </div>
        </div>
      </div>

      {/* Live Rolling CRT Scan Beam + Scanlines & Vignette Overlay */}
      <div className="crt-roll-beam absolute inset-x-0 top-0 z-20 pointer-events-none" />
      <div className="crt-scanlines absolute inset-0 z-20 pointer-events-none opacity-65" />
      <div className="crt-vignette absolute inset-0 z-20 pointer-events-none" />

      {/* Curved CRT TV Outer Frame Bezel SVG — thinner edges so sides don't eat into space */}
      <svg
        viewBox="0 0 1000 600"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full z-30 pointer-events-none"
      >
        <defs>
          <filter id="crtSoftEdge" x="-5%" y="-5%" width="110%" height="110%">
            <feGaussianBlur stdDeviation="4" />
          </filter>
        </defs>
        {/* Soft blurred inner CRT edge shadow */}
        <path
          fill="#000000"
          fillOpacity="0.55"
          fillRule="evenodd"
          filter="url(#crtSoftEdge)"
          d="M0 0 H1000 V600 H0 Z M26 18 Q500 4 974 18 Q992 300 974 582 Q500 596 26 582 Q8 300 26 18 Z"
        />
        {/* Crisp outer CRT TV black frame */}
        <path
          fill="#04060b"
          fillRule="evenodd"
          d="M0 0 H1000 V600 H0 Z M18 12 Q500 2 982 12 Q995 300 982 588 Q500 598 18 588 Q5 300 18 12 Z"
        />
      </svg>
    </section>
  )
}

export default Hero
