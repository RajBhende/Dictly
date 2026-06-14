import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 h-16 w-full backdrop-blur-sm bg-brand-bg/80 border-b border-brand-border">
      <div className="max-w-5xl mx-auto px-6 md:px-12 h-full flex items-center justify-between">
        <div className="flex flex-col">
          <span className="font-bold text-xl text-brand-text">Wispr Windows</span>
          <span className="text-xs text-brand-muted">v1.0.0 · Windows · Free</span>
        </div>
        <Button 
          asChild 
          className="bg-brand-btn text-white rounded-lg text-sm px-4 py-2 hover:bg-brand-btn/90"
        >
          <Link href="#TODO">Download</Link>
        </Button>
      </div>
    </nav>
  )
}
