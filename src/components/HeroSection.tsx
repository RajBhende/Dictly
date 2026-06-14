"use client"

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'

export default function HeroSection() {
  const [typedText, setTypedText] = useState('')
  const fullText = "Voice to text, anywhere you type."

  useEffect(() => {
    let index = 0
    const interval = setInterval(() => {
      if (index < fullText.length) {
        setTypedText(fullText.slice(0, index + 1))
        index++
      } else {
        clearInterval(interval)
      }
    }, 50)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="py-20 md:py-28 px-6 md:px-12 bg-brand-bg">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col items-center text-center">
          <Badge className="mb-6 bg-brand-card text-brand-text border-brand-border">
            v1.0.0 · Windows · Free
          </Badge>
          
          <h1 className="text-5xl md:text-6xl font-bold text-brand-text mb-6">
            {typedText}
            <span className="animate-pulse">|</span>
          </h1>
          
          <p className="text-lg text-brand-muted max-w-2xl mb-8">
            Transform your voice into text instantly. Hold your hotkey, speak naturally, 
            and watch your words appear in any application. 100% on-device, completely private.
          </p>
          
          <Button 
            asChild 
            className="bg-brand-btn text-white rounded-full px-8 py-3 text-lg hover:bg-brand-btn/90 mb-4"
          >
            <Link href="#TODO">Download for Windows</Link>
          </Button>
          
          <Link href="#install" className="text-sm text-brand-muted hover:text-brand-text mb-12">
            First time? See install steps →
          </Link>
          
          <div className="flex flex-wrap justify-center gap-4 mb-12 text-sm text-brand-muted">
            <span>Windows</span>
            <span>·</span>
            <span>100% On-device</span>
            <span>·</span>
            <span>Free forever</span>
            <span>·</span>
            <span>No account</span>
          </div>
          
          <Card className="border-brand-border bg-brand-card shadow-sm max-w-2xl w-full">
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-pill-recording animate-pulse"></div>
                <span className="text-sm text-brand-muted">Recording...</span>
              </div>
              <p className="text-brand-text text-lg">
                "Hey, can you send me the quarterly report by end of day? I need to review the numbers before tomorrow's meeting."
              </p>
              <div className="mt-4 pt-4 border-t border-brand-border">
                <p className="text-brand-muted text-sm italic">
                  Transcribed and pasted instantly
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
