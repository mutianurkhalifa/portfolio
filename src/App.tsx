import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Footer from './components/Footer'
import FloatingDock from './components/FloatingDock'
import ProjectDetail from './components/ProjectDetail'

export type ProjectCategory = 'all' | 'iot' | 'web' | 'design' | 'infra-ai'

function Home() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('all')

  return (
    <div className="min-h-screen bg-[#123c73]">
      <Hero onSelectDomain={setSelectedCategory} />
      <About />
      <Skills />
      <Projects
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />
      <Footer />
      <FloatingDock />
    </div>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/project/:id" element={<ProjectDetail />} />
      <Route path="*" element={<Home />} />
    </Routes>
  )
}

export default App
