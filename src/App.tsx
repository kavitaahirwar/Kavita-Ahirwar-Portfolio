import { MainLayout } from './layouts/MainLayout'
import { About } from './sections/About'
import { AISection } from './sections/AISection'
import { Architecture } from './sections/Architecture'
import { Contact } from './sections/Contact'
import { Experience } from './sections/Experience'
import { Hero } from './sections/Hero'
import { Performance } from './sections/Performance'
import { Projects } from './sections/Projects'
import { ResumeCTA } from './sections/ResumeCTA'
import { Skills } from './sections/Skills'
import { Testing } from './sections/Testing'

function App() {
  return (
    <MainLayout>
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Architecture />
      <Performance />
      <Testing />
      <AISection />
      <ResumeCTA />
      <Contact />
    </MainLayout>
  )
}

export default App
