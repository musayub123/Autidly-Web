'use client'
import FAQs from '@/components/Landing/FAQs/FAQs'
import Footer from '@/components/Landing/Footer/Footer'
import Hero from '@/components/Landing/Hero/Hero'
import HowItWorks from '@/components/Landing/HowItWorks/HowItWorks'
import Navbar from '@/components/Landing/Navbar/Navbar'
import PricingTable from '@/components/Landing/Pricing/Pricing'
import FunFacts from '@/components/Landing/FunFacts/FunFacts'

export default function LandingPage () {
   return (
      <div className="landing-page">
         <Navbar />
         <Hero />
         <HowItWorks />
         <FunFacts />
         <PricingTable />
         <FAQs />
         <Footer />
      </div>
   )
}
