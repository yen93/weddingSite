"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Heart, Send } from "lucide-react"

export function RSVPSection() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    attendance: "",
    guestCount: "1",
    plusOneName: "",
    mealPreference: "",
    plusOneMeal: "",
    dietaryRestrictions: "",
    songRequest: "",
    message: "",
    needsAccommodation: false,
  })

  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Here you would typically send the data to your backend
    console.log("RSVP Data:", formData)
    setIsSubmitted(true)
  }

  if (isSubmitted) {
    return (
      <section id="rsvp" className="py-20 bg-secondary/30">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-card rounded-lg p-12 border border-border shadow-sm">
            <Heart className="h-16 w-16 text-primary mx-auto mb-6 fill-current" />
            <h2 className="font-serif text-3xl text-foreground mb-4">Thank You!</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              We've received your RSVP and can't wait to celebrate with you on our special day. You should receive a
              confirmation email shortly.
            </p>
            <Button onClick={() => setIsSubmitted(false)} variant="outline">
              Submit Another RSVP
            </Button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="rsvp" className="py-20 bg-secondary/30">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl sm:text-5xl font-light text-foreground mb-6 text-balance">RSVP</h2>
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-px bg-primary w-16"></div>
            <Heart className="h-5 w-5 text-primary fill-current" />
            <div className="h-px bg-primary w-16"></div>
          </div>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Please respond by April 15, 2025. We can't wait to celebrate with you!
          </p>
        </div>

        <div className="bg-card rounded-lg p-8 border border-border shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Personal Information */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="firstName">First Name *</Label>
                <Input
                  id="firstName"
                  value={formData.firstName}
                  onChange={(e) => handleInputChange("firstName", e.target.value)}
                  required
                />
              </div>
              <div>
                <Label htmlFor="lastName">Last Name *</Label>
                <Input
                  id="lastName"
                  value={formData.lastName}
                  onChange={(e) => handleInputChange("lastName", e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  required
                />
              </div>
              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                />
              </div>
            </div>

            {/* Attendance */}
            <div>
              <Label className="text-base font-medium">Will you be attending? *</Label>
              <RadioGroup
                value={formData.attendance}
                onValueChange={(value) => handleInputChange("attendance", value)}
                className="mt-2"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="yes" id="yes" />
                  <Label htmlFor="yes">Yes, I'll be there!</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="no" id="no" />
                  <Label htmlFor="no">Sorry, I can't make it</Label>
                </div>
              </RadioGroup>
            </div>

            {formData.attendance === "yes" && (
              <>
                {/* Guest Count */}
                <div>
                  <Label htmlFor="guestCount">Number of Guests</Label>
                  <Select value={formData.guestCount} onValueChange={(value) => handleInputChange("guestCount", value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">Just me</SelectItem>
                      <SelectItem value="2">Me + 1 guest</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {formData.guestCount === "2" && (
                  <div>
                    <Label htmlFor="plusOneName">Plus One Name</Label>
                    <Input
                      id="plusOneName"
                      value={formData.plusOneName}
                      onChange={(e) => handleInputChange("plusOneName", e.target.value)}
                      placeholder="Full name of your guest"
                    />
                  </div>
                )}

                {/* Meal Preferences */}
                <div>
                  <Label htmlFor="mealPreference">Your Meal Preference *</Label>
                  <Select
                    value={formData.mealPreference}
                    onValueChange={(value) => handleInputChange("mealPreference", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select your meal preference" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="beef">Herb-Crusted Beef Tenderloin</SelectItem>
                      <SelectItem value="salmon">Pan-Seared Salmon</SelectItem>
                      <SelectItem value="vegetarian">Vegetarian Risotto</SelectItem>
                      <SelectItem value="vegan">Vegan Mediterranean Bowl</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {formData.guestCount === "2" && (
                  <div>
                    <Label htmlFor="plusOneMeal">Plus One Meal Preference</Label>
                    <Select
                      value={formData.plusOneMeal}
                      onValueChange={(value) => handleInputChange("plusOneMeal", value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select meal preference for your guest" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="beef">Herb-Crusted Beef Tenderloin</SelectItem>
                        <SelectItem value="salmon">Pan-Seared Salmon</SelectItem>
                        <SelectItem value="vegetarian">Vegetarian Risotto</SelectItem>
                        <SelectItem value="vegan">Vegan Mediterranean Bowl</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}

                {/* Dietary Restrictions */}
                <div>
                  <Label htmlFor="dietaryRestrictions">Dietary Restrictions or Allergies</Label>
                  <Textarea
                    id="dietaryRestrictions"
                    value={formData.dietaryRestrictions}
                    onChange={(e) => handleInputChange("dietaryRestrictions", e.target.value)}
                    placeholder="Please let us know about any dietary restrictions or allergies"
                    rows={3}
                  />
                </div>

                {/* Song Request */}
                <div>
                  <Label htmlFor="songRequest">Song Request</Label>
                  <Input
                    id="songRequest"
                    value={formData.songRequest}
                    onChange={(e) => handleInputChange("songRequest", e.target.value)}
                    placeholder="Any song you'd love to hear at the reception?"
                  />
                </div>

                {/* Accommodation */}
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="needsAccommodation"
                    checked={formData.needsAccommodation}
                    onCheckedChange={(checked) => handleInputChange("needsAccommodation", checked as boolean)}
                  />
                  <Label htmlFor="needsAccommodation">I need assistance with accessibility accommodations</Label>
                </div>
              </>
            )}

            {/* Message */}
            <div>
              <Label htmlFor="message">Message for the Couple</Label>
              <Textarea
                id="message"
                value={formData.message}
                onChange={(e) => handleInputChange("message", e.target.value)}
                placeholder="Share your well wishes or any special message"
                rows={4}
              />
            </div>

            <Button type="submit" className="w-full" size="lg">
              <Send className="h-4 w-4 mr-2" />
              Send RSVP
            </Button>
          </form>
        </div>
      </div>
    </section>
  )
}
