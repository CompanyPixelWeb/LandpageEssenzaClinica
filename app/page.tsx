import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { CredibilityBar } from "@/components/credibility-bar"
import { PromoBanner } from "@/components/promo-banner"
import { Treatments } from "@/components/treatments"
import { Process } from "@/components/process"
import { Gallery } from "@/components/gallery"
import { Packages } from "@/components/packages"
import { Safety } from "@/components/safety"
import { Team } from "@/components/team"
import { Testimonials } from "@/components/testimonials"
import { FAQ } from "@/components/faq"
import { LeadMagnet } from "@/components/lead-magnet"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <CredibilityBar />
        <PromoBanner />
        <Treatments />
        <Process />
        <Gallery />
        <Packages />
        <Safety />
        <Team />
        <Testimonials />
        <FAQ />
        <LeadMagnet />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
