"use client"

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'

export default function SmartTypingSection() {
  const [enabled, setEnabled] = useState(true)

  return (
    <section className="py-20 md:py-28 px-6 md:px-12 bg-brand-bg">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-semibold text-brand-text mb-12 text-center">
          Speak how you actually speak.
        </h2>
        
        <Card className="border border-brand-border bg-brand-card shadow-sm rounded-2xl mb-8">
          <CardContent className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-semibold text-brand-muted mb-4">
                  What you said
                </h3>
                <p className="text-brand-text text-lg leading-relaxed">
                  "Um, so like, I was thinking that we should probably, you know, 
                  maybe consider doing the thing with the project and stuff, 
                  because it's like, really important and stuff."
                </p>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-brand-muted mb-4">
                  What gets typed
                </h3>
                <p className="text-brand-text text-lg leading-relaxed">
                  "I was thinking we should consider doing the project, 
                  because it's really important."
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <Badge className="bg-brand-card text-brand-text border-brand-border">
            Fillers
          </Badge>
          <Badge className="bg-brand-card text-brand-text border-brand-border">
            Punctuation
          </Badge>
          <Badge className="bg-brand-card text-brand-text border-brand-border">
            Self-corrections
          </Badge>
        </div>
        
        <div className="flex items-center justify-center gap-3">
          <Switch 
            checked={enabled}
            onCheckedChange={setEnabled}
            className="data-[state=checked]:bg-brand-btn"
          />
          <span className="text-sm text-brand-muted">
            Always optional
          </span>
        </div>
      </div>
    </section>
  )
}
