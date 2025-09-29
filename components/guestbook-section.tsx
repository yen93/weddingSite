"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { MessageCircle, Heart, Send } from "lucide-react"

interface GuestbookEntry {
  id: number
  name: string
  message: string
  date: string
}

export function GuestbookSection() {
  const [entries, setEntries] = useState<GuestbookEntry[]>([
    {
      id: 1,
      name: "Emma & David Johnson",
      message:
        "We are so excited to celebrate with you both! Sarah, you've found your perfect match in Michael. Can't wait to dance the night away!",
      date: "March 15, 2025",
    },
    {
      id: 2,
      name: "The Martinez Family",
      message:
        "Congratulations to the happy couple! We've watched your love story unfold and it's been beautiful to witness. Here's to your forever!",
      date: "March 12, 2025",
    },
    {
      id: 3,
      name: "Jessica Chen",
      message:
        "Sarah, from college roommates to witnessing your wedding day - what a journey! Michael, you're getting an amazing woman. Love you both!",
      date: "March 10, 2025",
    },
  ])

  const [formData, setFormData] = useState({
    name: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.name.trim() && formData.message.trim()) {
      const newEntry: GuestbookEntry = {
        id: entries.length + 1,
        name: formData.name,
        message: formData.message,
        date: new Date().toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        }),
      }
      setEntries([newEntry, ...entries])
      setFormData({ name: "", message: "" })
    }
  }

  return (
    <section className="py-20 bg-secondary/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl sm:text-5xl font-light text-foreground mb-6 text-balance">Guestbook</h2>
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-px bg-primary w-16"></div>
            <MessageCircle className="h-5 w-5 text-primary" />
            <div className="h-px bg-primary w-16"></div>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Leave us a message! We'd love to hear your well wishes, favorite memories, or just a note to let us know
            you're thinking of us.
          </p>
        </div>

        {/* Guestbook Form */}
        <div className="bg-card rounded-lg p-8 border border-border shadow-sm mb-12">
          <h3 className="font-serif text-xl text-foreground mb-6 text-center">Leave a Message</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="guestName">Your Name</Label>
              <Input
                id="guestName"
                value={formData.name}
                onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                placeholder="Enter your name"
                required
              />
            </div>
            <div>
              <Label htmlFor="guestMessage">Your Message</Label>
              <Textarea
                id="guestMessage"
                value={formData.message}
                onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                placeholder="Share your well wishes, favorite memories, or any message for the happy couple..."
                rows={4}
                required
              />
            </div>
            <Button type="submit" className="w-full">
              <Send className="h-4 w-4 mr-2" />
              Sign Guestbook
            </Button>
          </form>
        </div>

        {/* Guestbook Entries */}
        <div className="space-y-6">
          <h3 className="font-serif text-2xl text-center text-foreground mb-8">Messages from Our Loved Ones</h3>
          {entries.map((entry) => (
            <div key={entry.id} className="bg-card rounded-lg p-6 border border-border shadow-sm">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Heart className="h-5 w-5 text-primary fill-current" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-foreground">{entry.name}</h4>
                    <span className="text-sm text-muted-foreground">{entry.date}</span>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{entry.message}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground italic">
            "Thank you for all the love and support. We can't wait to celebrate with each and every one of you!"
          </p>
          <p className="text-muted-foreground mt-2">- Sarah & Michael</p>
        </div>
      </div>
    </section>
  )
}
