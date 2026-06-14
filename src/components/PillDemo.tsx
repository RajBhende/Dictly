"use client"

import { useState, useEffect } from 'react'

export default function PillDemo() {
  const [currentState, setCurrentState] = useState(0)

  const states = [
    { label: "Recording", color: "bg-pill-recording", glow: "shadow-[0_0_20px_rgba(255,69,0,0.5)]" },
    { label: "Transcribing", color: "bg-pill-transcribing", glow: "shadow-[0_0_20px_rgba(139,92,246,0.5)]" },
    { label: "Cleaning", color: "bg-blue-500", glow: "shadow-[0_0_20px_rgba(59,130,246,0.5)]" },
    { label: "Inserting", color: "bg-pill-inserting", glow: "shadow-[0_0_20px_rgba(34,197,94,0.5)]" },
    { label: "Loading", color: "bg-gray-400", glow: "shadow-[0_0_20px_rgba(156,163,175,0.5)]" },
    { label: "Idle", color: "bg-brand-muted", glow: "" }
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentState((prev) => (prev + 1) % states.length)
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  const state = states[currentState]

  return (
    <section className="py-20 md:py-28 px-6 md:px-12 bg-brand-bg">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-semibold text-brand-text mb-12 text-center">
          A glance is all it takes.
        </h2>
        
        <div className="flex justify-center mb-8">
          <div 
            className={`
              rounded-full px-6 py-2 backdrop-blur-md 
              ${state.color} ${state.glow}
              transition-all duration-300
              text-white font-medium
            `}
          >
            {state.label}
          </div>
        </div>
        
        <div className="flex flex-wrap justify-center gap-4 text-sm text-brand-muted">
          <span>Recording</span>
          <span>→</span>
          <span>Transcribing</span>
          <span>→</span>
          <span>Cleaning</span>
          <span>→</span>
          <span>Inserting</span>
          <span>→</span>
          <span>Loading</span>
          <span>→</span>
          <span>Idle</span>
        </div>
      </div>
    </section>
  )
}
