import "./Home.module.css"
import Header from "@/reusable_sections/Header"
import Hero from "./sections/Hero"
import PlacesDirectory from "./sections/PlacesDirectory"
import HotCoupons from "./sections/HotCoupons"
import PartnersBenefits from "./sections/PartnersBenefits"
import BusinessPartnership from "./sections/BusinessPartnership"
import Faq from "./sections/Faq"
import Footer from "@/reusable_sections/Footer"
import { MobileBottomNav } from "@/components/ui/MobileBottomNav"

export default function HomePage() {

  return (
    <div className="pb-16 md:pb-0">
      <Header />
      <Hero />
      <PlacesDirectory />
      <HotCoupons />
      <PartnersBenefits />
      <BusinessPartnership />
      <Faq />
      <Footer />
      <MobileBottomNav />
    </div>
  )
}
