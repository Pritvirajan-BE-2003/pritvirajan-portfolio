import { Footer } from './components/layout/Footer'
import { GrainOverlay } from './components/layout/GrainOverlay'
import { Masthead } from './components/layout/Masthead'
import { AboutSection } from './components/sections/AboutSection'
import { CertificationsSection } from './components/sections/CertificationsSection'
import { ContactSection } from './components/sections/ContactSection'
import { EducationSection } from './components/sections/EducationSection'
import { ExperienceSection } from './components/sections/ExperienceSection'
import { ExpertiseSection } from './components/sections/ExpertiseSection'
import { HeroSection } from './components/sections/HeroSection'
import { InternshipsSection } from './components/sections/InternshipsSection'
import { ProjectsSection } from './components/sections/ProjectsSection'
import { ExperimentsSection } from './components/sections/ExperimentsSection'
import { SkipToContent } from './components/ui/SkipToContent'
import { SECTION_NAV_ITEMS } from './data/navigation'
import { PORTFOLIO_PROFILE } from './data/portfolio'

export function App() {
  return (
    <div className="relative flex min-h-svh flex-col bg-charcoal-950 text-ivory-100">
      <GrainOverlay />
      <SkipToContent />

      <Masthead
        brandName={PORTFOLIO_PROFILE.name}
        headline={PORTFOLIO_PROFILE.headline}
        editionLabel={PORTFOLIO_PROFILE.editionLabel}
        items={SECTION_NAV_ITEMS}
      />

      <main id="main-content" className="flex-1">
        <HeroSection
          name={PORTFOLIO_PROFILE.name}
          editionLabel={PORTFOLIO_PROFILE.editionLabel}
        />

        <AboutSection
          lead={PORTFOLIO_PROFILE.aboutLead}
          body={PORTFOLIO_PROFILE.aboutBody}
          highlights={PORTFOLIO_PROFILE.aboutHighlights}
        />

        <ExpertiseSection categories={PORTFOLIO_PROFILE.expertise} />

        <ExperienceSection items={PORTFOLIO_PROFILE.experience} />

        <InternshipsSection items={PORTFOLIO_PROFILE.internships} />

        <ProjectsSection projects={PORTFOLIO_PROFILE.projects} />

        <ExperimentsSection experiments={PORTFOLIO_PROFILE.experiments} />

        <EducationSection items={PORTFOLIO_PROFILE.education} />

        <CertificationsSection items={PORTFOLIO_PROFILE.certifications} />

        <ContactSection
          name={PORTFOLIO_PROFILE.name}
          headline={PORTFOLIO_PROFILE.headline}
          contacts={PORTFOLIO_PROFILE.contacts}
        />
      </main>

      <Footer
        brandName={PORTFOLIO_PROFILE.name}
        headline={PORTFOLIO_PROFILE.headline}
        items={SECTION_NAV_ITEMS}
      />
    </div>
  )
}

export default App
