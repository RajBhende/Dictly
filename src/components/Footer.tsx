import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-[#F5F5DC] py-12 px-6 md:px-12">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-1">
            <h3 className="font-bold text-xl text-brand-text mb-2">Wispr Windows</h3>
            <p className="text-sm text-brand-muted">
              Voice to text, anywhere you type.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-brand-text mb-4">Product</h4>
            <ul className="space-y-2">
              <li>
                <Link href="#" className="text-sm text-brand-muted hover:text-brand-text">
                  Download
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-brand-muted hover:text-brand-text">
                  Features
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-brand-muted hover:text-brand-text">
                  Pricing
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-brand-text mb-4">Tools</h4>
            <ul className="space-y-2">
              <li>
                <Link href="#" className="text-sm text-brand-muted hover:text-brand-text">
                  Documentation
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-brand-muted hover:text-brand-text">
                  API Reference
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-brand-muted hover:text-brand-text">
                  Support
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-brand-text mb-4">Company</h4>
            <ul className="space-y-2">
              <li>
                <Link href="#" className="text-sm text-brand-muted hover:text-brand-text">
                  About
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-brand-muted hover:text-brand-text">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-brand-muted hover:text-brand-text">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-brand-border pt-8 text-center">
          <p className="text-sm text-brand-muted">
            © 2026 Wispr Windows. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
