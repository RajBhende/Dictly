import { Card, CardContent } from '@/components/ui/card'

export default function FeaturesGrid() {
  const features = [
    {
      emoji: "🧠",
      title: "Runs entirely on your PC",
      description: "100% on-device processing means your voice never leaves your computer."
    },
    {
      emoji: "✨",
      title: "Smart Typing cleanup",
      description: "Automatically removes fillers, fixes punctuation, and cleans up your speech."
    },
    {
      emoji: "📖",
      title: "Custom dictionary",
      description: "Add your own words, names, and technical terms for perfect transcription."
    },
    {
      emoji: "⌨️",
      title: "Push-to-talk, your key",
      description: "Choose any hotkey you want. Press to record, release to transcribe."
    },
    {
      emoji: "💊",
      title: "Floating status pill",
      description: "Always know when you're recording, transcribing, or inserting text."
    },
    {
      emoji: "🔑",
      title: "Bring your own API key",
      description: "Use OpenAI, Groq, or Deepgram with your own API key for cloud options."
    },
    {
      emoji: "⚡",
      title: "Always ready",
      description: "No setup required. Install, grant microphone permissions, and start speaking."
    },
    {
      emoji: "📋",
      title: "Pastes anywhere",
      description: "Works in any application with a text field - email, docs, terminal, browser."
    },
    {
      emoji: "🎚️",
      title: "Choose your engine",
      description: "Local models from Tiny to Large, or cloud providers for maximum accuracy."
    }
  ]

  return (
    <section className="py-20 md:py-28 px-6 md:px-12 bg-brand-bg">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-semibold text-brand-text mb-12 text-center">
          Everything you need.
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="border border-brand-border bg-brand-card shadow-sm rounded-2xl"
            >
              <CardContent className="p-6">
                <div className="text-3xl mb-3">{feature.emoji}</div>
                <h3 className="text-xl font-semibold text-brand-text mb-2">
                  {feature.title}
                </h3>
                <p className="text-brand-muted">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
