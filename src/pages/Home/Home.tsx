import "./Home.module.css"
import Header from "@/reusable_sections/Header"
import ScrollWorldHero from "./sections/ScrollWorldHero"
import Experiences from "./sections/Experiences"
import Values from "./sections/Values"
import Gallery from "./sections/Gallery"
import HowItWorks from "./sections/HowItWorks"
import Testimonials from "./sections/Testimonials"
import FinalCTA from "./sections/FinalCTA"
import PlacesDirectory from "./sections/PlacesDirectory"
import HotCoupons from "./sections/HotCoupons"
import PartnersBenefits from "./sections/PartnersBenefits"
import BusinessPartnership from "./sections/BusinessPartnership"
import Faq from "./sections/Faq"
import Footer from "@/reusable_sections/Footer"
import { MobileBottomNav } from "@/components/ui/MobileBottomNav"

/**
 * Cinematic home page: a scroll-scrubbed drone flight over the Judean hills,
 * then full-bleed editorial sections (experiences → values → places →
 * moments → coupons → how it works → testimonials → partners → FAQ → CTA).
 */
export default function HomePage() {
  return (
    <div className="pb-16 md:pb-0">
      <a href="#תוכן" className="skip-link">דלגו לתוכן</a>
      <Header overlay />

      <ScrollWorldHero />

      <main id="תוכן" tabIndex={-1} className="outline-none">
        <Experiences />
        <Values />
        <PlacesDirectory />
        <Gallery />
        <HotCoupons />
        <HowItWorks />
        <Testimonials />
        <PartnersBenefits />
        <BusinessPartnership />
        <Faq />
        <FinalCTA />
      </main>

      <Footer />
      <MobileBottomNav />
    </div>
  )
}
