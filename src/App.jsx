import { useState } from 'react'
import './App.css'

import AIHeroSection from './Components/Hero_component/ai_hero_section_component'
import AIProjectsAboutSection from './Components/Project_About_component/ai_projects_about_section'
import AIPMVVComponent from './Components/Purpose_Mission_Vision_Vale_component/ai_pmvv_component'
import AIQuoteSection from './Components/Quote_component/ai_quote_section'
import AITechStackSection from './Components/Tech_stack_component/ai_tech_stack_sec'
import AIFooterComponent from './Components/Footer/ai_footer_component'
import AINavbar from './Components/nav_bar_component/ai_nav_bar_section'
import ProjectDetailPage from './Components/Project_Detail/project_detail_page'

function App() {
  const [ishome, setishome] = useState(true)
  const activeProject = new URLSearchParams(window.location.search).get('project')

  if (activeProject === 'vision-smart-energy') {
    return (
      <div className="app">
        <ProjectDetailPage portfolioHomeHref={window.location.pathname} />
      </div>
    )
  }

  return (
    <div className="app">
      <AINavbar ishome={setishome} hidden />

      {ishome ? (
        <main>
          {/* 1. HOME: AIHeroSection */}
          <div id="home">
            <AIHeroSection />
          </div>

          {/* 2. PROJECTS & ABOUT ME: AIProjectsAboutSection */}
          <AIProjectsAboutSection />

          {/* 3. PURPOSE, MISSION, VISION, CORE VALUES: AIPMVVComponent */}
          <div id="purpose">
            <AIPMVVComponent />
          </div>

          {/* 4. QUOTE: AIQuoteSection */}
          <AIQuoteSection />

          {/* 5. TECH STACK: AITechStackSection */}
          <div id="techstack">
            <AITechStackSection />
          </div>
        </main>
      ) : null}

      {/* 6. CONTACT: AIFooterComponent */}
      <div id="contact">
        <AIFooterComponent />
      </div>
    </div>
  )
}

export default App
