import "./Home.module.css"
import Header from "@/reusable_sections/Header"
import LivePhotoHero from "./sections/LivePhotoHero"
import Experiences from "./sections/Experiences"
import Values from "./sections/Values"
import PlacesDirectory from "./sections/PlacesDirectory"
import HotCoupons from "./sections/HotCoupons"
import BusinessPartnership from "./sections/BusinessPartnership"
import Faq from "./sections/Faq"
import Footer from "@/reusable_sections/Footer"

/**
 * Home page: rotating live photos with the search, then experiences → why Tili → places →
 * coupons → business signup → FAQ. Gallery, HowItWorks, Testimonials, PartnersBenefits and
 * FinalCTA were taken off the page on 2026-12-20 (files kept, easy to bring back).
 */
export default function HomePage() {
  return (
    <div>
      <a href="#תוכן" className="skip-link">דלגו לתוכן</a>
      <Header overlay />

      <LivePhotoHero />

      <main id="תוכן" tabIndex={-1} className="outline-none">
        <Experiences />
        <Values />
        <PlacesDirectory />
        <HotCoupons />
        <BusinessPartnership />
        <Faq />
      </main>

      <Footer />
    </div>
  )
}
