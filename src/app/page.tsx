import { Header } from "@/components/sections/Header"
import { Hero } from "@/components/sections/Hero"
import { SignatureDish } from "@/components/sections/SignatureDish"
import { MenuPreview } from "@/components/sections/MenuPreview"
import { HowItWorks } from "@/components/sections/HowItWorks"
import { Gallery } from "@/components/sections/Gallery"
import { Testimonials } from "@/components/sections/Testimonials"
import { About } from "@/components/sections/About"
import { Brands } from "@/components/sections/Brands"
import { Location } from "@/components/sections/Location"
import { Contact } from "@/components/sections/Contact"
import { Hours } from "@/components/sections/Hours"
import { UrgencyCTA } from "@/components/sections/UrgencyCTA"
import { FAQ } from "@/components/sections/FAQ"
import { Footer } from "@/components/sections/Footer"

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero
          heading="Generous Portions, Poolside Moments"
          body="Cozy family restaurant in Kyanja with outdoor dining & spacious pool area for large hosting. Perfect for families, friends, and celebrations."
        />
        <SignatureDish />
        <MenuPreview />
        <HowItWorks />
        <Gallery />
        <Testimonials />
        <About />
        <Brands />
        <Location />
        <Contact />
        <Hours />
        <UrgencyCTA />
        <FAQ />
      </main>
      <Footer />
    </>
  )
}