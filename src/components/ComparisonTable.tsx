import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

export default function ComparisonTable() {
  const features = [
    { name: "100% on-device processing", yourApp: "✓", windows: "✗", cloud: "✗" },
    { name: "Fast local transcription", yourApp: "✓", windows: "Partial", cloud: "Partial" },
    { name: "Choose your own model", yourApp: "✓", windows: "✗", cloud: "Partial" },
    { name: "Custom hotkey, push-to-talk", yourApp: "✓", windows: "✗", cloud: "✗" },
    { name: "No subscription, no account", yourApp: "✓", windows: "✓", cloud: "✗" },
    { name: "Pastes into any focused app", yourApp: "✓", windows: "Partial", cloud: "✗" }
  ]

  return (
    <section className="py-20 md:py-28 px-6 md:px-12 bg-brand-bg">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-semibold text-brand-text mb-12 text-center">
          Built for the way you actually work.
        </h2>
        
        <div className="border border-brand-border bg-brand-card rounded-2xl overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-brand-btn">
                <TableHead className="text-white font-semibold">Feature</TableHead>
                <TableHead className="text-white font-semibold">Your App</TableHead>
                <TableHead className="text-white font-semibold">Windows Dictation</TableHead>
                <TableHead className="text-white font-semibold">Cloud apps</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {features.map((feature, index) => (
                <TableRow key={index} className="border-brand-border">
                  <TableCell className="text-brand-text font-medium">{feature.name}</TableCell>
                  <TableCell className="text-brand-text font-semibold">{feature.yourApp}</TableCell>
                  <TableCell className="text-brand-muted">{feature.windows}</TableCell>
                  <TableCell className="text-brand-muted">{feature.cloud}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </section>
  )
}
