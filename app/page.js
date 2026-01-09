import HeroSection from "@/app/components/HeroSection"
import AboutSection from "@/app/components/AboutSection"
import SkillsSection from "@/app/components/SkillsSection"
import ResumeSection from "@/app/components/ResumeSection"
import ProjectsSection from "@/app/components/ProjectsSection"
import ContactSection from "@/app/components/ContactSection"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen overflow-hidden">
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ResumeSection />
      <ProjectsSection />
      <ContactSection />
    </div>
  )
}
