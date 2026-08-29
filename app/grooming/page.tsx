import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import GroomingHero from '@/components/grooming/grooming-hero'
import ServicesSection from '@/components/grooming/services-section'
import ProcessSection from '@/components/grooming/process-section'
import BenefitsGrid from '@/components/grooming/benefits-grid'
import CoachesSection from '@/components/grooming/coaches-section'
import ContactSection from '@/components/home/contact-section'

export default function GroomingPage() {
  return (
    <>
      <Navbar />
      <main>
        <GroomingHero />
        <ServicesSection />
        <ProcessSection />
        <BenefitsGrid />
        {/* <CoachesSection /> */}
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
