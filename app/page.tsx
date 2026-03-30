import HeroSection from '@/components/sections/HeroSection'
import WhyChooseUs from '@/components/sections/WhyChooseUs'
import TourHighlights from '@/components/sections/TourHighlights'
import FleetPreview from '@/components/sections/FleetPreview'
import HowToBook from '@/components/sections/HowToBook'

export default function Home() {
  return (
    <main>
      <HeroSection />
      <WhyChooseUs />
      <TourHighlights />
      <FleetPreview />
      <HowToBook />
      {/* ReviewsStrip — add when you have real reviews from client */}
    </main>
  )
}