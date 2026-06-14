import { Card, CardContent } from '@/components/ui/card'

export default function InstallSteps() {
  const steps = [
    {
      number: "01",
      title: "Run the installer",
      description: "Double-click the .exe and follow the setup wizard"
    },
    {
      number: "02",
      title: "Launch the app",
      description: "Open it, grant Microphone permissions, hold your hotkey to start"
    }
  ]

  return (
    <section id="install" className="py-20 md:py-28 px-6 md:px-12 bg-brand-bg">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-semibold text-brand-text mb-12 text-center">
          Got the download? Here's how to run it.
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {steps.map((step, index) => (
            <Card 
              key={index} 
              className="border border-brand-border bg-brand-card shadow-sm rounded-2xl"
            >
              <CardContent className="p-8">
                <div className="text-4xl font-bold text-brand-muted mb-4">
                  {step.number}
                </div>
                <h3 className="text-xl font-semibold text-brand-text mb-3">
                  {step.title}
                </h3>
                <p className="text-brand-muted">
                  {step.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
