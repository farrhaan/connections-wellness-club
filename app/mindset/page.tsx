import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import MindsetHero from '@/components/mindset/mindset-hero'
import WellnessPillars from '@/components/mindset/wellness-pillars'
import ResourceLibrary from '@/components/mindset/resource-library'
import MindsetCTA from '@/components/mindset/mindset-cta'
import ContactSection from '@/components/home/contact-section'

export default function MindsetPage() {
  return (
    <>
      <Navbar />
      <main>
        <MindsetHero />
        <WellnessPillars />
        <ResourceLibrary />
        <MindsetCTA />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
