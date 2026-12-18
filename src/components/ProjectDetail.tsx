import { useEffect, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { assetUrl, projects } from '../data/project'
import Footer from './Footer'

function ProjectDetailContent({ id }: { id?: string }) {
  const navigate = useNavigate()
  const [selected, setSelected] = useState<string | null>(null)
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [isPlaying, setIsPlaying] = useState(true)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [id])

  useEffect(() => {
    if (!selected) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelected(null)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selected])

  const currentIndex = projects.findIndex((p) => p.id === id)
  const project = projects[currentIndex]
  const prevProject = projects[currentIndex - 1]
  const nextProject = projects[currentIndex + 1]

  if (!project) {
    return (
      <div className="min-h-screen bg-[#123c73] text-white flex flex-col items-center justify-center p-8 text-center">
        <p className="font-display text-2xl text-[#ff8dc6] mb-4">Project not found</p>
        <button
          type="button"
          onClick={() => navigate('/')}
          className="min-h-[44px] px-5 py-2.5 rounded-full bg-[#ff73b9] text-black font-display font-bold border-2 border-black pop-shadow-sm"
        >
          Back to Portfolio
        </button>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#123c73] text-white relative overflow-hidden">
      <div className="bg-glow-blob fixed -top-24 -left-24 w-96 h-96 opacity-60" />
      <div className="bg-glow-blob fixed top-[35%] -right-24 w-80 h-80 opacity-50" />
      <div className="bg-glow-blob fixed -bottom-24 left-1/4 w-96 h-96 opacity-45" />

      {/* Hero Banner */}
      <header className="relative w-full py-14 sm:py-20 px-6 bg-gradient-to-b from-[#174a8a] via-[#123c73] to-[#0f3363] border-b-2 border-black text-center overflow-hidden">
        <img
          src={assetUrl('photos/Star 1.png')}
          alt=""
          width={56}
          height={56}
          className="w-10 sm:w-14 absolute top-6 left-6 sm:left-16 animate-twinkle opacity-85 pointer-events-none"
        />
        <img
          src={assetUrl('photos/Star 1.png')}
          alt=""
          width={56}
          height={56}
          className="w-10 sm:w-14 absolute bottom-6 right-6 sm:right-16 animate-twinkle opacity-85 pointer-events-none"
          style={{ animationDelay: '0.8s' }}
        />

        <div className="relative z-10 max-w-3xl mx-auto">
          {/* Project indicator dots */}
          <div className="flex items-center justify-center gap-2 mb-4">
            {projects.map((p, i) => (
              <button
                key={p.id}
                type="button"
                onClick={() => navigate(`/project/${p.id}`)}
                aria-label={`View ${p.title}`}
                aria-current={i === currentIndex ? 'page' : undefined}
                className={`rounded-full transition-all duration-300 border border-black ${
                  i === currentIndex ? 'w-7 h-2.5 bg-[#ff73b9]' : 'w-2.5 h-2.5 bg-white/40 hover:bg-white/70'
                }`}
              />
            ))}
          </div>

          <div className="inline-flex items-center gap-2 bg-[#0b274d] border-2 border-black pop-shadow-sm rounded-full px-4 py-1 text-xs font-display font-bold text-[#ff9dcf] mb-3">
            <span>{project.lockerCode}</span>
            <span aria-hidden="true">·</span>
            <span>Project {currentIndex + 1} of {projects.length}</span>
            {project.year && (
              <>
                <span aria-hidden="true">·</span>
                <span>{project.year}</span>
              </>
            )}
          </div>

          <h1 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold text-white mb-3 drop-shadow-[0_4px_0_#000]">
            {project.title}
          </h1>
          <p className="text-[#ff8dc6] font-display font-semibold text-base sm:text-xl">
            {project.role} · <span className="text-blue-100 font-normal">{project.type}</span>
          </p>
        </div>
      </header>

      <main className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 py-10 sm:py-14">
        {/* Back button */}
        <button
          type="button"
          onClick={() => {
            navigate('/')
            setTimeout(() => {
              document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
            }, 120)
          }}
          className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white hover:bg-blue-50 text-[#123c73] font-display font-bold text-sm border-2 border-black pop-shadow-sm mb-8 transition-transform hover:-translate-y-0.5"
        >
          Back to Lockers
        </button>

        {/* Tools */}
        <div className="flex flex-wrap gap-2 mb-10">
          {project.tools.map((t) => (
            <span
              key={t}
              className="bg-[#ff73b9] text-black font-display font-semibold text-xs sm:text-sm px-4 py-1.5 rounded-full border-2 border-black pop-shadow-sm"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Cover or honest placeholder */}
        {project.cover ? (
          <div className="mb-12 rounded-3xl border-2 border-black pop-shadow-lg overflow-hidden bg-[#0b274d]">
            {project.coverType === 'video' ? (
              <div className="relative w-full aspect-video group">
                <video
                  ref={videoRef}
                  src={project.cover}
                  poster={project.coverPoster}
                  className="w-full h-full object-cover"
                  autoPlay
                  loop
                  muted
                  playsInline
                />
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-3 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity duration-300">
                  <button
                    type="button"
                    onClick={() => {
                      const v = videoRef.current
                      if (!v) return
                      if (isPlaying) {
                        v.pause()
                      } else {
                        v.play()
                      }
                      setIsPlaying(!isPlaying)
                    }}
                    className="min-h-[44px] bg-white text-black px-4 py-1.5 rounded-full text-sm font-display font-bold border-2 border-black pop-shadow-sm"
                  >
                    {isPlaying ? 'Pause' : 'Play'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const v = videoRef.current
                      if (!v) return
                      v.currentTime = 0
                      v.play()
                      setIsPlaying(true)
                    }}
                    className="min-h-[44px] bg-white text-black px-4 py-1.5 rounded-full text-sm font-display font-bold border-2 border-black pop-shadow-sm"
                  >
                    Restart
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setSelected(project.cover)}
                aria-label={`Open full preview of ${project.title}`}
                className="block w-full bg-transparent border-0 p-0"
              >
                <img
                  src={project.cover}
                  alt={project.title}
                  width={900}
                  height={480}
                  className="w-full object-cover max-h-[480px] hover:scale-[1.01] transition-transform"
                />
              </button>
            )}
          </div>
        ) : (
          <div className="mb-12 rounded-3xl border-2 border-black pop-shadow bg-[#0e2d57]/90 p-8 sm:p-10 text-center">
            <p className="font-display text-lg text-[#ff9dcf] mb-2">
              Visual Preview Coming Soon
            </p>
            <p className="text-blue-100/85 text-sm max-w-md mx-auto">
              Project screenshots and build documentation for {project.title} have not been uploaded to this portfolio yet.
            </p>
          </div>
        )}

        {/* Summary & Impact Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <section className="bg-[#0e2d57]/90 border-2 border-black pop-shadow rounded-3xl p-6 sm:p-7">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#ff8dc6] mb-3">
              About This Project
            </h2>
            <p className="text-blue-100 leading-relaxed text-sm sm:text-base">{project.summary}</p>
          </section>

          <section className="bg-[#0e2d57]/90 border-2 border-black pop-shadow rounded-3xl p-6 sm:p-7">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#ff8dc6] mb-3">
              What I Did
            </h2>
            <p className="text-blue-100 leading-relaxed text-sm sm:text-base">{project.impact}</p>
          </section>
        </div>

        {/* Process Timeline */}
        {project.process && project.process.length > 0 && (
          <section className="mb-12">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-6 drop-shadow-[0_3px_0_#000]">
              The <span className="text-[#ff73b9]">Process</span>
            </h2>
            <div className="flex flex-col gap-6">
              {project.process.map(({ step, title, desc, image }) => (
                <div
                  key={`${step}-${title}`}
                  className="bg-[#0e2d57]/90 border-2 border-black pop-shadow rounded-3xl p-5 sm:p-7 flex flex-col md:flex-row gap-6 items-start"
                >
                  <div className="bg-[#ff73b9] text-black font-display font-bold text-xl sm:text-2xl px-4 py-2 rounded-2xl border-2 border-black pop-shadow-sm shrink-0">
                    {step}
                  </div>
                  <div className="flex-1 w-full">
                    <h3 className="font-display font-bold text-white text-lg sm:text-xl mb-2">
                      {title}
                    </h3>
                    {desc && (
                      <p className="text-blue-100/90 text-sm sm:text-base leading-relaxed mb-4">
                        {desc}
                      </p>
                    )}
                    {image && (
                      <button
                        type="button"
                        onClick={() => setSelected(image)}
                        aria-label={`Zoom image for ${title}`}
                        className="block w-full bg-transparent border-0 p-0 rounded-2xl overflow-hidden"
                      >
                        <img
                          src={image}
                          alt={title}
                          width={640}
                          height={360}
                          className="w-full rounded-2xl border-2 border-black object-cover aspect-video hover:scale-[1.01] transition-transform duration-300"
                        />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Demo Video */}
        {project.demoVideo && (
          <section className="mb-12">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-5 drop-shadow-[0_3px_0_#000]">
              How It <span className="text-[#ff73b9]">Works</span>
            </h2>
            <div className="rounded-3xl overflow-hidden border-2 border-black pop-shadow-lg bg-black">
              <video
                src={project.demoVideo}
                className="w-full aspect-video object-cover"
                controls
                playsInline
              />
            </div>
          </section>
        )}

        {/* Project Report */}
        {project.report && (
          <div className="flex justify-center mb-12">
            <a
              href={project.report}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center gap-2 bg-[#ff73b9] hover:bg-[#ff8ac5] text-black font-display font-bold px-6 py-3 rounded-full border-2 border-black pop-shadow transition-transform hover:-translate-y-0.5"
            >
              Read Full Report
            </a>
          </div>
        )}

        {/* What I Learned */}
        <section className="bg-[#174a8a]/85 border-2 border-black pop-shadow rounded-3xl p-6 sm:p-8 mb-10">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#ff8dc6] mb-3">
            Notes &amp; Takeaways
          </h2>
          <p className="text-blue-100 leading-relaxed text-sm sm:text-base">{project.learned}</p>
        </section>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 pb-10 border-b border-white/15 mb-10">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="bg-[#0b274d] text-[#ff9dcf] text-xs font-semibold px-3.5 py-1.5 rounded-full border border-black"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Prev / Next Navigation */}
        <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-4">
          {prevProject ? (
            <button
              type="button"
              onClick={() => navigate(`/project/${prevProject.id}`)}
              className="min-h-[44px] flex flex-col items-start gap-1 text-left px-5 py-3 rounded-2xl bg-[#0e2d57] hover:bg-[#174a8a] border-2 border-black pop-shadow-sm transition-colors"
            >
              <span className="text-[#ff9dcf] text-xs font-bold">Previous Locker</span>
              <span className="font-display text-white font-bold">{prevProject.title}</span>
            </button>
          ) : (
            <div />
          )}

          {nextProject ? (
            <button
              type="button"
              onClick={() => navigate(`/project/${nextProject.id}`)}
              className="min-h-[44px] flex flex-col items-end gap-1 text-right px-5 py-3 rounded-2xl bg-[#0e2d57] hover:bg-[#174a8a] border-2 border-black pop-shadow-sm transition-colors"
            >
              <span className="text-[#ff9dcf] text-xs font-bold">Next Locker</span>
              <span className="font-display text-white font-bold">{nextProject.title}</span>
            </button>
          ) : (
            <div />
          )}
        </div>
      </main>

      <Footer />

      {/* Lightbox */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
          onClick={() => setSelected(null)}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 sm:p-8"
        >
          <img
            src={selected}
            alt="Expanded project preview"
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl max-h-[90vh] rounded-2xl border-2 border-white/30 shadow-2xl object-contain"
          />
          <button
            type="button"
            onClick={() => setSelected(null)}
            aria-label="Close preview"
            className="absolute top-5 right-6 bg-[#ff73b9] text-black font-bold w-11 h-11 rounded-full border-2 border-black pop-shadow-sm flex items-center justify-center"
          >
            X
          </button>
        </div>
      )}
    </div>
  )
}

function ProjectDetail() {
  const { id } = useParams()
  return <ProjectDetailContent key={id} id={id} />
}

export default ProjectDetail
