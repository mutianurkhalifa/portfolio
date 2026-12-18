import { useState } from 'react'
import { assetUrl, SITE_CONFIG } from '../data/project'

function Footer() {
  const [copied, setCopied] = useState(false)

  const scrollToHero = () => {
    document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' })
  }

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
    <footer
      id="contact"
      className="relative w-full pt-14 pb-24 sm:pb-20 px-6 bg-[#0b274d] border-t-2 border-black overflow-hidden"
    >
      <div className="max-w-5xl mx-auto flex flex-col items-center text-center gap-4 relative z-10">
        <div className="w-16 h-16 rounded-full bg-[#ff73b9] border-2 border-black pop-shadow-sm overflow-hidden flex items-center justify-center mb-1">
          <img
            src={assetUrl('photos/Group 15.png')}
            alt="Mutia illustrated avatar"
            width={56}
            height={56}
            className="w-14 h-14 object-contain object-top translate-y-1"
          />
        </div>

        <span className="px-3.5 py-1 rounded-full bg-[#123c73] border border-[#ff73b9]/60 text-[#ff9dcf] font-display font-bold text-xs uppercase tracking-wider">
          End of Broadcast · Thanks for visiting
        </span>

        <div className="flex items-center gap-3">
          <img
            src={assetUrl('photos/Star 1.png')}
            alt=""
            width={28}
            height={28}
            className="w-7 h-7 animate-twinkle"
          />
          <p className="font-display font-bold text-2xl sm:text-3xl text-white">
            Mutia Nur <span className="text-[#ff73b9]">Khalifa</span>
          </p>
          <img
            src={assetUrl('photos/Star 1.png')}
            alt=""
            width={28}
            height={28}
            className="w-7 h-7 animate-twinkle"
            style={{ animationDelay: '0.9s' }}
          />
        </div>

        <p className="text-blue-100/90 text-sm sm:text-base max-w-md">
          Politeknik Manufaktur Bandung · Industrial Informatics Engineering.
          Reach out for internships, collaborations, or project chats.
        </p>

        <div className="flex flex-wrap justify-center gap-3 mt-2">
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="min-h-[44px] inline-flex items-center px-5 py-2 rounded-full bg-[#ff73b9] hover:bg-[#ff8ac5] text-black font-display font-bold text-sm border-2 border-black pop-shadow-sm transition-transform hover:-translate-y-0.5"
          >
            Email
          </a>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="min-h-[44px] inline-flex items-center px-5 py-2 rounded-full bg-white hover:bg-blue-50 text-[#123c73] font-display font-bold text-sm border-2 border-black pop-shadow-sm transition-transform hover:-translate-y-0.5"
          >
            {copied ? 'Email Copied' : 'Copy Email'}
          </button>
          <a
            href={SITE_CONFIG.github}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center px-5 py-2 rounded-full bg-white hover:bg-blue-50 text-[#123c73] font-display font-bold text-sm border-2 border-black pop-shadow-sm transition-transform hover:-translate-y-0.5"
          >
            GitHub
          </a>
          <a
            href={SITE_CONFIG.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center px-5 py-2 rounded-full bg-white hover:bg-blue-50 text-[#123c73] font-display font-bold text-sm border-2 border-black pop-shadow-sm transition-transform hover:-translate-y-0.5"
          >
            LinkedIn
          </a>
          <button
            type="button"
            onClick={scrollToHero}
            className="min-h-[44px] inline-flex items-center px-5 py-2 rounded-full bg-[#123c73] hover:bg-[#194e94] text-white font-display font-bold text-sm border-2 border-black pop-shadow-sm transition-transform hover:-translate-y-0.5"
          >
            Back to Top
          </button>
        </div>

        <p className="text-blue-200/60 text-xs mt-4">
          © 2026 {SITE_CONFIG.name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
