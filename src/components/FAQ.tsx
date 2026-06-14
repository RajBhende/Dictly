"use client"

import { useState } from 'react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'

export default function FAQ() {
  const faqs = [
    {
      question: "Is this app really free?",
      answer: "Yes, completely free. No subscriptions, no hidden fees, no account required. Just download and use."
    },
    {
      question: "Does it work offline?",
      answer: "Yes! With local models, everything happens on your PC. No internet connection needed for transcription."
    },
    {
      question: "What is Smart Typing?",
      answer: "Smart Typing automatically removes fillers (um, uh, like), adds proper punctuation, and cleans up self-corrections to make your speech read like polished text."
    },
    {
      question: "Does it send my voice to the cloud?",
      answer: "Not with local models. Your voice never leaves your computer. If you choose cloud providers (OpenAI, Groq, Deepgram), you'll need your own API key."
    },
    {
      question: "Can I change the hotkey?",
      answer: "Yes, you can choose any hotkey you want. Press and hold to record, release to transcribe."
    },
    {
      question: "Which model should I use?",
      answer: "We recommend the Base model (~150MB) for most users. It offers a great balance of speed and accuracy. Use Tiny for quick notes, or Large v3 for maximum accuracy."
    },
    {
      question: "Does it work in every app?",
      answer: "Yes, it pastes text into any application with a text field - email clients, docs, browsers, terminals, Slack, Teams, and more."
    }
  ]

  return (
    <section className="py-20 md:py-28 px-6 md:px-12 bg-brand-bg">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-semibold text-brand-text mb-12 text-center">
          Common questions.
        </h2>
        
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem 
              key={index} 
              value={`item-${index}`}
              className="border-brand-border"
            >
              <AccordionTrigger className="text-brand-text hover:text-brand-btn">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-brand-muted">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
