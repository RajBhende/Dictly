import { Card, CardContent } from '@/components/ui/card'

export default function UseCasesGrid() {
  const useCases = [
    {
      title: "Email & long replies",
      description: "Draft emails and respond to messages faster than typing. Perfect for long-form communication."
    },
    {
      title: "Code comments & PRs",
      description: "Write clear documentation and pull request descriptions without breaking your coding flow."
    },
    {
      title: "Slack & Teams",
      description: "Quickly respond to team messages and participate in discussions while staying focused."
    },
    {
      title: "Docs & notes",
      description: "Capture thoughts and ideas instantly in your favorite note-taking apps."
    },
    {
      title: "Forms & search bars",
      description: "Fill out forms and search queries without switching between keyboard and mouse."
    },
    {
      title: "Terminal commands",
      description: "Speak complex commands and have them typed directly into your terminal."
    }
  ]

  return (
    <section className="py-20 md:py-28 px-6 md:px-12 bg-brand-bg">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-semibold text-brand-text mb-12 text-center">
          Write everywhere you type.
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {useCases.map((useCase, index) => (
            <Card 
              key={index} 
              className="border border-brand-border bg-brand-card shadow-sm rounded-2xl"
            >
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-brand-text mb-3">
                  {useCase.title}
                </h3>
                <p className="text-brand-muted">
                  {useCase.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
