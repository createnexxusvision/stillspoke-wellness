import { HeroSection } from '@/components/sections/HeroSection'
import { AboutSection } from '@/components/sections/AboutSection'
import { WorldGateway } from '@/components/sections/WorldGateway'
import { ServicesSection } from '@/components/sections/ServicesSection'
import { EventsSection } from '@/components/sections/EventsSection'
import { CommunitySection } from '@/components/sections/CommunitySection'
import { TestimonialsSection } from '@/components/sections/TestimonialsSection'
import { EmailSignup } from '@/components/sections/EmailSignup'
import { Navigation } from '@/components/layout/Navigation'
import { Footer } from '@/components/layout/Footer'
import { MusicPlayer } from '@/components/music/MusicPlayer'
import { CookieConsent } from '@/components/ui/CookieConsent'

export default function HomePage() {
  return (
    <>
      <Navigation />
      <main>
        <HeroSection />
        <AboutSection />
        <CommunitySection />
        <WorldGateway />
        <ServicesSection />
        <EventsSection />
        <TestimonialsSection />
        <EmailSignup />
      </main>
      <Footer />
      <MusicPlayer />
      <CookieConsent />
    </>
  )
}
