import { Badge } from '@/components/ui/badge'

export default function PrivacySection() {
  return (
    <section className="py-20 md:py-28 px-6 md:px-12 bg-brand-bg">
      <div className="max-w-5xl mx-auto">
        <div className="bg-[#1A1A1A] rounded-2xl p-8 md:p-12">
          <div className="flex flex-wrap justify-center gap-4 mb-6">
            <Badge className="bg-brand-card text-brand-text border-brand-border">
              On-device processing
            </Badge>
            <Badge className="bg-brand-card text-brand-text border-brand-border">
              No cloud required
            </Badge>
            <Badge className="bg-brand-card text-brand-text border-brand-border">
              No data collection
            </Badge>
          </div>
          
          <p className="text-white text-center text-lg max-w-3xl mx-auto">
            Your voice never leaves your computer. All transcription happens locally on your machine. 
            We don't collect, store, or transmit your audio data. Your privacy is built into every feature.
          </p>
        </div>
      </div>
    </section>
  )
}
