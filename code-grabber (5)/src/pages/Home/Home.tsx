import "./Home.module.css"
import Header from "../../reusable_sections/Header"
import CityFilters from "./sections/CityFilters"
import PlaceListings from "./sections/PlaceListings"
import SiteRating from "./sections/SiteRating"
import SiteFeedback from "./sections/SiteFeedback"
import Footer from "../../reusable_sections/Footer"

export default function HomePage() {

  return (
    <div>
      <Header />
      <CityFilters />
      <PlaceListings />
      <SiteRating />
      <SiteFeedback />
      <Footer />
    </div>
  )
}
