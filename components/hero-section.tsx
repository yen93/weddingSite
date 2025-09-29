"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Heart } from "lucide-react"

export function HeroSection() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  // Wedding date - June 15, 2025
  const weddingDate = new Date("2025-06-15T16:00:00")

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime()
      const distance = weddingDate.getTime() - now

      if (distance > 0) {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        })
      }
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center hero-gradient">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
        style={{
          backgroundImage: `url('/romantic-wedding-venue-with-soft-lighting.jpg')`,
        }}
      />

      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        {/* Couple Names */}
        <div className="mb-8">
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-light text-foreground mb-4 text-balance">
            Sarah & Michael
          </h1>
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px bg-primary w-16"></div>
            <Heart className="h-6 w-6 text-primary fill-current" />
            <div className="h-px bg-primary w-16"></div>
          </div>
          <p className="text-xl sm:text-2xl text-muted-foreground font-light">June 15, 2025</p>
          <p className="text-lg text-muted-foreground mt-2">Napa Valley, California</p>
        </div>

        {/* Countdown Timer */}
        <div className="mb-12">
          <h2 className="text-2xl font-serif text-foreground mb-6">Counting Down to Forever</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-md mx-auto">
            <div className="bg-card/80 backdrop-blur-sm rounded-lg p-4 border border-border">
              <div className="text-3xl font-bold text-primary">{timeLeft.days}</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wide">Days</div>
            </div>
            <div className="bg-card/80 backdrop-blur-sm rounded-lg p-4 border border-border">
              <div className="text-3xl font-bold text-primary">{timeLeft.hours}</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wide">Hours</div>
            </div>
            <div className="bg-card/80 backdrop-blur-sm rounded-lg p-4 border border-border">
              <div className="text-3xl font-bold text-primary">{timeLeft.minutes}</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wide">Minutes</div>
            </div>
            <div className="bg-card/80 backdrop-blur-sm rounded-lg p-4 border border-border">
              <div className="text-3xl font-bold text-primary">{timeLeft.seconds}</div>
              <div className="text-sm text-muted-foreground uppercase tracking-wide">Seconds</div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <a href="#rsvp">RSVP Now</a>
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
          >
            <a href="#story">Our Story</a>
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  )
}
