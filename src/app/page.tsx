import Navbar from '@/components/Navbar'
import HeroSection from '@/components/HeroSection'
import HowItWorks from '@/components/HowItWorks'
import UseCasesGrid from '@/components/UseCasesGrid'
import SmartTypingSection from '@/components/SmartTypingSection'
import DictionarySection from '@/components/DictionarySection'
import FeaturesGrid from '@/components/FeaturesGrid'
import PillDemo from '@/components/PillDemo'
import ComparisonTable from '@/components/ComparisonTable'
import PrivacySection from '@/components/PrivacySection'
import ModelsSection from '@/components/ModelsSection'
import InstallSteps from '@/components/InstallSteps'
import FAQ from '@/components/FAQ'
import CTASection from '@/components/CTASection'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="bg-[#FFFFEB] text-[#1A1A1A]">
      <Navbar />
      <HeroSection />
      <HowItWorks />
      <UseCasesGrid />
      <SmartTypingSection />
      <DictionarySection />
      <FeaturesGrid />
      <PillDemo />
      <ComparisonTable />
      <PrivacySection />
      <ModelsSection />
      <InstallSteps />
      <FAQ />
      <CTASection />
      <Footer />
    </main>
  )
}
