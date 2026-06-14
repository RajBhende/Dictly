import { Card, CardContent } from '@/components/ui/card'

export default function DictionarySection() {
  const dictionaries = [
    {
      title: "Names",
      words: ["Aarav", "Priya", "Rajesh", "Ananya", "Vikram", "Meera"]
    },
    {
      title: "Technical",
      words: ["API", "GraphQL", "Docker", "Kubernetes", "TypeScript", "React"]
    },
    {
      title: "Medical",
      words: ["Hypertension", "Diabetes", "Cardiology", "Pediatrics", "Radiology", "Oncology"]
    },
    {
      title: "Legal",
      words: ["Jurisdiction", "Litigation", "Contract", "Liability", "Statute", "Verdict"]
    }
  ]

  return (
    <section className="py-20 md:py-28 px-6 md:px-12 bg-brand-bg">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-semibold text-brand-text mb-12 text-center">
          Your words, your way.
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {dictionaries.map((dict, index) => (
            <Card 
              key={index} 
              className="border border-brand-border bg-brand-card shadow-sm rounded-2xl"
            >
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-brand-text mb-4">
                  {dict.title}
                </h3>
                <ul className="space-y-2">
                  {dict.words.map((word, wordIndex) => (
                    <li 
                      key={wordIndex} 
                      className="text-brand-muted text-sm"
                    >
                      • {word}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
