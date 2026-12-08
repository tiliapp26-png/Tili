import "./Home.module.css"
import Header from "@/reusable_sections/Header"
import Hero from "./sections/Hero"
import HowItWorks from "./sections/HowItWorks"
import Testimonials from "./sections/Testimonials"
import FinalCTA from "./sections/FinalCTA"
import PlacesDirectory from "./sections/PlacesDirectory"
import HotCoupons from "./sections/HotCoupons"
import Footer from "@/reusable_sections/Footer"
import { MobileBottomNav } from "@/components/ui/MobileBottomNav"

export default function HomePage() {

  return (
    <div className="pb-16 md:pb-0">
      <Header />
      
      {/* 10K Standard: Hero Section with Video */}
      <Hero />
      
      {/* 10K Standard: Features Section (Why Tili) */}
      <section id="why-tili" className="py-16 md:py-24 px-4 sm:px-6 bg-background">
        <div className="mx-auto max-w-[1200px]">
          <div className="mb-12">
            <h2 className="text-4xl md:text-5xl font-bold font-serif text-primary mb-4 text-center">
              למה טילי?
            </h2>
            <p className="text-center text-muted-foreground max-w-2xl mx-auto">
              קהילה של משפחות דומות שחיות בערכים יהודיים מסורתיים ומודעות חברתית
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "קהילה חמה",
                description: "התחבר עם משפחות דומות החוליות בערכים יהודיים מסורתיים",
                icon: "👨‍👩‍👧‍👦"
              },
              {
                title: "קרבה לטבע",
                description: "גלה מקומות טבעיים מדהימים כשהוא שומר על כללי קדושה",
                icon: "🌲"
              },
              {
                title: "חיים מכוונים",
                description: "זמן משפחה עם הלכה, אדרת וטבע - בחירה מהותית כל יום",
                icon: "🕯️"
              },
              {
                title: "קזוּת למודעים",
                description: "מקומות כשרים מובחרים ומטבח דרך אתיקה מודעת",
                icon: "🍽️"
              },
              {
                title: "דירוג מקומות",
                description: "ספר לקהילה על המקומות החביבים עליך עם המלצות אמיתיות",
                icon: "📍"
              },
              {
                title: "דרך של חסד",
                description: "פעולה טובה וצדקה - מחובריות שעושה הבדל בחיים של אחרים",
                icon: "💜"
              }
            ].map((feature, idx) => (
              <div
                key={idx}
                className="p-6 rounded-lg bg-card border border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-primary mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* 10K Standard: How It Works Section (Timeline) */}
      <HowItWorks />
      
      {/* 10K Standard: Testimonials Section (Social Proof) */}
      <Testimonials />
      
      {/* 10K Standard: Final CTA (Call-to-Action) */}
      <FinalCTA />
      
      {/* Existing Sections */}
      <PlacesDirectory />
      <HotCoupons />
      <Footer />
      <MobileBottomNav />
    </div>
  )
}
