import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function CTASection() {
  return (
    <section className="py-20 md:py-28 px-6 md:px-12 bg-brand-bg">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-semibold text-brand-text mb-6">
          Start speaking, stop typing.
        </h2>
        
        <p className="text-lg text-brand-muted max-w-2xl mx-auto mb-8">
          Transform the way you work with voice-to-text that's fast, private, and completely free.
        </p>
        
        <Button 
          asChild 
          className="bg-brand-btn text-white rounded-full px-8 py-3 text-lg hover:bg-brand-btn/90 mb-4"
        >
          <Link href="#TODO">Download for Windows</Link>
        </Button>
        
        <p className="text-sm text-brand-muted">
          Free download · Windows 10/11 · No account required
        </p>
      </div>
    </section>
  )
}
