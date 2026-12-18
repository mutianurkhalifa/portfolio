import { useState } from 'react'
import { motion } from 'framer-motion'
import { assetUrl, projects, SITE_CONFIG } from '../data/project'

function About() {
  const [photoSrc, setPhotoSrc] = useState(assetUrl('photos/mutia-about-cutout.png'))
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${SITE_CONFIG.email}`
    }
  }

  return (
    <section
      id="about"
      className="relative py-20 sm:py-28 px-5 sm:px-8 overflow-hidden bg-gradient-to-b from-[#0f3363] via-[#133e76] to-[#123c73]"
    >
      <div className="bg-glow-blob absolute top-10 -left-24 w-72 h-72 sm:w-96 sm:h-96" />
      <div className="bg-glow-blob absolute -top-10 -right-24 w-80 h-80 sm:w-[420px] sm:h-[420px]" />
      <div className="bg-glow-blob absolute -bottom-24 left-1/4 w-72 h-72 sm:w-96 sm:h-96" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true, amount: 0.2 }}
        className="relative max-w-6xl mx-auto"
      >
        <img
          src={assetUrl('photos/Star 1.png')}
          alt=""
          width={80}
          height={80}
          className="w-14 sm:w-20 h-auto absolute -top-7 left-2 sm:-top-8 sm:left-4 z-20 animate-twinkle select-none pointer-events-none drop-shadow-[0_6px_12px_rgba(0,0,0,0.35)]"
        />
        <img
          src={assetUrl('photos/Star 1.png')}
          alt=""
          width={80}
          height={80}
          className="w-14 sm:w-20 h-auto absolute -bottom-7 right-2 sm:-bottom-8 sm:right-4 z-20 animate-twinkle select-none pointer-events-none drop-shadow-[0_6px_12px_rgba(0,0,0,0.35)]"
          style={{ animationDelay: '1s' }}
        />

        {/* Main Rounded Navy Card */}
        <div className="relative rounded-[32px] sm:rounded-[40px] bg-gradient-to-br from-[#174a8a]/90 via-[#123c73]/95 to-[#0c2952]/95 border-2 border-black/80 shadow-[0_24px_60px_rgba(4,16,38,0.65)] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-6 lg:gap-8 px-6 sm:px-10 md:px-12 pt-10 sm:pt-12">
            {/* Left Side: Formal Portrait + Sitting Cartoon Mini-Me */}
            <div className="lg:col-span-5 relative flex justify-center items-end self-end min-h-[320px] sm:min-h-[420px] lg:min-h-[460px] order-2 lg:order-1">
              <div className="absolute bottom-8 w-72 h-72 rounded-full bg-[#ff73b9]/20 blur-2xl pointer-events-none" />

              <motion.img
                src={assetUrl('photos/mutia-sitting.png')}
                alt="Mutia illustrated buddy sitting"
                width={128}
                height={128}
                animate={{ y: [0, -5, 0], rotate: [-2, 2, -2] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="w-24 sm:w-28 md:w-32 h-auto absolute left-0 sm:left-2 lg:-left-2 bottom-[42%] sm:bottom-[43%] z-10 drop-shadow-[0_8px_14px_rgba(0,0,0,0.45)] select-none"
              />

              <img
                src={photoSrc}
                onError={() => setPhotoSrc(assetUrl('photos/foto-formal-cutout.png'))}
                alt="Mutia Nur Khalifa"
                width={440}
                height={520}
                className="relative z-10 w-[300px] sm:w-[370px] md:w-[410px] lg:w-full max-w-[440px] h-auto object-contain object-bottom drop-shadow-[0_14px_28px_rgba(0,0,0,0.45)] select-none"
              />
            </div>

            {/* Right Side: About Me Wordmark & Story */}
            <div className="lg:col-span-7 flex flex-col justify-center pb-4 lg:pb-12 text-center lg:text-left order-1 lg:order-2">
              <div className="flex justify-center lg:justify-start mb-4">
                <h2 className="sr-only">About Me</h2>
                <img
                  src={assetUrl('photos/fontbolt-10.png')}
                  alt="About Me"
                  width={380}
                  height={80}
                  className="w-[240px] sm:w-[340px] md:w-[380px] h-auto select-none drop-shadow-[0_8px_16px_rgba(0,0,0,0.35)]"
                />
              </div>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 mb-4">
                <img
                  src={assetUrl('photos/fontbolt-9.png')}
                  alt="Hi!"
                  width={48}
                  height={36}
                  className="w-10 sm:w-12 h-auto select-none"
                />
                <p className="font-display font-bold text-xl sm:text-2xl text-white">
                  I&apos;m <span className="text-[#ff8dc6]">Mutia Nur Khalifa</span>,
                </p>
              </div>

              <p className="text-blue-100 text-base sm:text-lg leading-relaxed mb-3">
                An Industrial Informatics Engineering student at{' '}
                <span className="font-semibold text-white">Politeknik Manufaktur Bandung</span>{' '}
                with hands-on experience in IoT development, industrial networking, and AI image classification.
              </p>
              <p className="text-blue-100/90 text-sm sm:text-base leading-relaxed mb-6">
                I enjoy building practical systems from scratch: serial device servers and MikroTik routers for client sites, ESP32-based IoT hardware, full-stack web apps, and original character mascots.
              </p>

              {/* Quick Highlight Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                <div className="bg-[#0e2d57]/90 border-2 border-black pop-shadow-sm rounded-2xl px-4 py-3 text-left">
                  <p className="text-[11px] uppercase tracking-wider text-[#ff8dc6] font-bold">Campus</p>
                  <p className="font-display font-bold text-white text-sm">Polman Bandung</p>
                </div>
                <div className="bg-[#0e2d57]/90 border-2 border-black pop-shadow-sm rounded-2xl px-4 py-3 text-left">
                  <p className="text-[11px] uppercase tracking-wider text-[#ff8dc6] font-bold">Focus</p>
                  <p className="font-display font-bold text-white text-sm">IoT · Networking · AI</p>
                </div>
                <div className="bg-[#0e2d57]/90 border-2 border-black pop-shadow-sm rounded-2xl px-4 py-3 text-left">
                  <p className="text-[11px] uppercase tracking-wider text-[#ff8dc6] font-bold">Projects</p>
                  <p className="font-display font-bold text-white text-sm">{projects.length} Listed Works</p>
                </div>
              </div>

              {/* Interest Pills */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-2.5 mb-6">
                {[
                  'IoT & Embedded',
                  'Networking (MTCNA)',
                  'Web Development',
                  'AI & Computer Vision',
                  'Product Design',
                  'Graphic Design',
                ].map((item) => (
                  <span
                    key={item}
                    className="bg-[#ff73b9] text-black font-display font-semibold text-xs sm:text-sm px-4 py-1.5 rounded-full border-2 border-black pop-shadow-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>

              {/* Action Row */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-3">
                {SITE_CONFIG.cvUrl ? (
                  <a
                    href={SITE_CONFIG.cvUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] inline-flex items-center px-5 py-2 rounded-full bg-white hover:bg-blue-50 text-[#123c73] font-display font-bold text-xs sm:text-sm border-2 border-black pop-shadow-sm transition-transform hover:-translate-y-0.5"
                  >
                    Download CV
                  </a>
                ) : (
                  <a
                    href={`mailto:${SITE_CONFIG.email}?subject=Request%20CV%20-%20Mutia%20Nur%20Khalifa`}
                    className="min-h-[44px] inline-flex items-center px-5 py-2 rounded-full bg-white hover:bg-blue-50 text-[#123c73] font-display font-bold text-xs sm:text-sm border-2 border-black pop-shadow-sm transition-transform hover:-translate-y-0.5"
                  >
                    Request CV via Email
                  </a>
                )}

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="min-h-[44px] inline-flex items-center px-5 py-2 rounded-full bg-[#0e2d57] hover:bg-[#194e94] text-white font-display font-bold text-xs sm:text-sm border-2 border-black pop-shadow-sm transition-transform hover:-translate-y-0.5"
                >
                  {copied ? 'Email Copied' : `Copy ${SITE_CONFIG.email}`}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mutia's Creative & Engineering Journey */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              year: '2022',
              title: 'First Spark in IoT',
              desc: 'Co-built Socker: Smoke Sucker with MQ2 sensor and Telegram alerts, sparking my interest in hardware.',
            },
            {
              year: '2023-2024',
              title: 'IoT Internship & Web',
              desc: 'Interned at PT Rastek Inovasi Digital configuring USR-N510 and MikroTik routers, and built Trashey full-stack web app.',
            },
            {
              year: '2024',
              title: 'Productive Clock',
              desc: 'Built an ESP32 RGB P10 LED matrix schedule reminder with Pomodoro timer, prayer schedule, and PClock mascot.',
            },
            {
              year: '2024-2026',
              title: 'Polman & Wuhan Program',
              desc: 'Pursuing Industrial Informatics at Polman Bandung, building AI/IoT projects, and completing 322 hours of training in Wuhan, China.',
            },
          ].map((step) => (
            <div
              key={step.year}
              className="bg-[#0e2d57]/90 border-2 border-black pop-shadow-sm rounded-2xl p-4 sm:p-5 text-left hover:-translate-y-1 transition-transform"
            >
              <span className="inline-block bg-[#ff73b9] text-black font-display font-bold text-xs px-3 py-0.5 rounded-full border border-black mb-2.5">
                {step.year}
              </span>
              <h3 className="font-display font-bold text-white text-base mb-1">{step.title}</h3>
              <p className="text-blue-100/85 text-xs sm:text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

export default About
