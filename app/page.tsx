import { HeroSection } from "@/components/hero-section"
import { Navigation } from "@/components/navigation"
import { OurStorySection } from "@/components/our-story-section"
import { WeddingPartySection } from "@/components/wedding-party-section"
import { EventDetailsSection } from "@/components/event-details-section"
import { GallerySection } from "@/components/gallery-section"
import { RSVPSection } from "@/components/rsvp-section"
import { RegistrySection } from "@/components/registry-section"
import { TravelSection } from "@/components/travel-section"
import { FAQSection } from "@/components/faq-section"
import { GuestbookSection } from "@/components/guestbook-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <OurStorySection />
      <WeddingPartySection />
      <EventDetailsSection />
      <GallerySection />
      <RSVPSection />
      <RegistrySection />
      <TravelSection />
      <FAQSection />
      <GuestbookSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
