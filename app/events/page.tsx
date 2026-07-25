import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import EventsHero from '@/components/events/events-hero'
import EventFormats from '@/components/events/event-formats'
import UpcomingEvents from '@/components/events/upcoming-events'

export default function EventsPage() {
  return (
    <>
      <Navbar />
      <main>
        <EventsHero />
        <EventFormats />
        <UpcomingEvents />
      </main>
      <Footer />
    </>
  )
}
