import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export default function ModelsSection() {
  const localModels = [
    { name: "Tiny", size: "~75MB", description: "Fastest, good for quick notes" },
    { name: "Base", size: "~150MB", description: "Balanced speed and accuracy", recommended: true },
    { name: "Small", size: "~500MB", description: "Better accuracy for longer text" },
    { name: "Medium", size: "~1.5GB", description: "High accuracy for professional use" },
    { name: "Large v3", size: "~3GB", description: "Best accuracy, slower processing" }
  ]

  const cloudProviders = [
    { name: "OpenAI", description: "GPT-4o, best for complex language" },
    { name: "Groq", description: "Lightning-fast inference" },
    { name: "Deepgram", description: "Specialized in speech-to-text" }
  ]

  return (
    <section className="py-20 md:py-28 px-6 md:px-12 bg-brand-bg">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-semibold text-brand-text mb-12 text-center">
          Choose your engine.
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-xl font-semibold text-brand-text mb-6">Local Models</h3>
            <div className="space-y-4">
              {localModels.map((model, index) => (
                <Card 
                  key={index} 
                  className="border border-brand-border bg-brand-card shadow-sm rounded-2xl"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="text-lg font-semibold text-brand-text">
                        {model.name}
                      </h4>
                      {model.recommended && (
                        <Badge className="bg-brand-btn text-white">
                          Recommended
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-brand-muted mb-2">{model.size}</p>
                    <p className="text-brand-muted">{model.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="text-xl font-semibold text-brand-text mb-6">Cloud Providers</h3>
            <div className="space-y-4">
              {cloudProviders.map((provider, index) => (
                <Card 
                  key={index} 
                  className="border border-brand-border bg-brand-card shadow-sm rounded-2xl"
                >
                  <CardContent className="p-6">
                    <h4 className="text-lg font-semibold text-brand-text mb-2">
                      {provider.name}
                    </h4>
                    <p className="text-brand-muted">{provider.description}</p>
                    <p className="text-xs text-brand-muted mt-2">
                      Requires your own API key
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
