"use client"

import { useState, useEffect } from "react"
import { LandingNavbar } from "@/components/landing/landing-navbar"
import { HeroSlider } from "@/components/landing/hero-slider"
import { FeaturesSection } from "@/components/landing/features-section"
import { HowItWorks } from "@/components/landing/how-it-works"
import { AIChatbotLanding } from "@/components/landing/ai-chatbot-landing"
import { SiteFooter } from "@/components/landing/site-footer"

export default function Home() {
  const [dark, setDark] = useState(true)

  useEffect(() => {
    const stored = localStorage.getItem("unipath-theme")
    if (stored !== null) setDark(stored === "dark")
  }, [])

  const toggleDark = () => {
    setDark((prev) => {
      const next = !prev
      localStorage.setItem("unipath-theme", next ? "dark" : "light")
      return next
    })
  }

  return (
    <div className={dark ? "dark" : ""} style={{ minHeight: "100svh" }}>
      <div
        className="relative"
        style={{
          background: dark ? "#060E1C" : "#F9FAFB",
          minHeight: "100svh",
        }}
      >
        <LandingNavbar dark={dark} toggleDark={toggleDark} />

        <div style={{ background: "#060E1C" }}>
          <HeroSlider />
        </div>

        <FeaturesSection />
        <HowItWorks />
        <SiteFooter />

        <AIChatbotLanding />
      </div>
    </div>
  )
}
