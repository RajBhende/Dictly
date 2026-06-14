export default function HowItWorks() {
  return (
    <section className="py-20 md:py-28 px-6 md:px-12 bg-brand-bg">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-semibold text-brand-text mb-12 text-center">
          Three steps. No setup required.
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-brand-card border border-brand-border flex items-center justify-center mb-4">
              <span className="text-4xl font-bold text-brand-muted">1</span>
            </div>
            <h3 className="text-xl font-semibold text-brand-text mb-2">Hold</h3>
            <p className="text-brand-muted">
              Press and hold your hotkey to start recording
            </p>
          </div>
          
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-brand-card border border-brand-border flex items-center justify-center mb-4">
              <span className="text-4xl font-bold text-brand-muted">2</span>
            </div>
            <h3 className="text-xl font-semibold text-brand-text mb-2">Speak</h3>
            <p className="text-brand-muted">
              Talk naturally while the pill glows
            </p>
          </div>
          
          <div className="flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-brand-card border border-brand-border flex items-center justify-center mb-4">
              <span className="text-4xl font-bold text-brand-muted">3</span>
            </div>
            <h3 className="text-xl font-semibold text-brand-text mb-2">Release</h3>
            <p className="text-brand-muted">
              Your words are transcribed and pasted instantly
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
