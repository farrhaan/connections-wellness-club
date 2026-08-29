import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import HeroSection from '@/components/home/hero-section'
import WhyDifferentSection from '@/components/home/why-different-section'
import PillarsSection from '@/components/home/pillars-section'
import FeaturedEventsSection from '@/components/home/featured-events-section'
import TestimonialsSection from '@/components/home/testimonials-section'
import AboutSection from '@/components/home/about-section'
import ContactSection from '@/components/home/contact-section'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <WhyDifferentSection />
        <PillarsSection />
        {/* <FeaturedEventsSection /> */}
        <TestimonialsSection />
        <AboutSection />
        <ContactSection/>
      </main>
      <Footer />
    </>
  )
}
