import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { ServicesSection } from "@/components/services-section"
import { AboutSection } from "@/components/about-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { FAQSection } from "@/components/faq-section"
import { InfoGae } from "@/components/infogae"
import { WhyChooseSection } from "@/components/whyChoose-section"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <InfoGae/>
      <ServicesSection />
      <WhyChooseSection/>
      {/* <AboutSection /> */}
      <FAQSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
