"use client"

import { useState } from "react"
import { ChevronDown, ChevronUp, HelpCircle } from "lucide-react"

export function FAQSection() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null)

  const faqs = [
    {
      question: "What is the dress code?",
      answer:
        "We're requesting cocktail attire for our celebration. The ceremony will be held outdoors on grass, so please consider comfortable footwear. Ladies, we recommend avoiding stiletto heels for the outdoor portions of the event.",
    },
    {
      question: "Are children welcome?",
      answer:
        "We love your little ones, but we've decided to keep our wedding celebration adults-only to allow all our guests to relax and enjoy the evening. We hope you understand and can arrange childcare for the day.",
    },
    {
      question: "Can I bring a plus-one?",
      answer:
        "Due to venue capacity, we can only accommodate plus-ones for guests who received an invitation addressed to them and a guest. If you're unsure, please check your invitation or contact us directly.",
    },
    {
      question: "What time should I arrive?",
      answer:
        "Please plan to arrive 30 minutes before the ceremony start time (3:30 PM) to allow for parking and seating. The ceremony will begin promptly at 4:00 PM.",
    },
    {
      question: "Will the ceremony be indoors or outdoors?",
      answer:
        "Our ceremony will be held outdoors in the beautiful vineyard setting. In case of inclement weather, we have a covered backup location at the same venue.",
    },
    {
      question: "Is there parking available?",
      answer:
        "Yes! Complimentary valet parking will be provided at the venue. We recommend arriving early as parking can fill up quickly during peak season in Napa Valley.",
    },
    {
      question: "Can I take photos during the ceremony?",
      answer:
        "We're having an unplugged ceremony, so we kindly ask that you keep phones and cameras put away during the ceremony itself. Our professional photographer will capture all the special moments. Feel free to take photos during the reception!",
    },
    {
      question: "What about dietary restrictions?",
      answer:
        "Please let us know about any dietary restrictions or allergies when you RSVP. Our caterer can accommodate most dietary needs including vegetarian, vegan, gluten-free, and other special requirements.",
    },
    {
      question: "Will there be transportation provided?",
      answer:
        "We are not providing group transportation, but we highly recommend using ride-sharing services or designated drivers as we'll be serving wine and cocktails throughout the evening.",
    },
    {
      question: "What's the weather typically like in June?",
      answer:
        "June in Napa Valley is usually warm and sunny with temperatures in the 70s-80s during the day and cooling to the 60s in the evening. We recommend bringing a light jacket or wrap for the evening celebration.",
    },
    {
      question: "Is there a gift registry?",
      answer:
        "Your presence at our wedding is the greatest gift! For those who have asked, we've registered at Williams Sonoma, Crate & Barrel, and Amazon. We also have a honeymoon fund for those who prefer to contribute to our travel memories.",
    },
    {
      question: "Will there be dancing?",
      answer:
        "We'll have a live band and DJ for dancing from 10 PM until 1 AM. We encourage you to bring your dancing shoes and help us celebrate on the dance floor!",
    },
  ]

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index)
  }

  return (
    <section className="py-20 bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl sm:text-5xl font-light text-foreground mb-6 text-balance">
            Frequently Asked Questions
          </h2>
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-px bg-primary w-16"></div>
            <HelpCircle className="h-5 w-5 text-primary" />
            <div className="h-px bg-primary w-16"></div>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            We've compiled answers to the most common questions about our wedding day. If you don't see your question
            here, please don't hesitate to contact us!
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-card rounded-lg border border-border shadow-sm">
              <button
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-secondary/50 transition-colors duration-200 rounded-lg"
                onClick={() => toggleFAQ(index)}
              >
                <h3 className="font-medium text-foreground pr-4">{faq.question}</h3>
                {openFAQ === index ? (
                  <ChevronUp className="h-5 w-5 text-primary flex-shrink-0" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-primary flex-shrink-0" />
                )}
              </button>
              {openFAQ === index && (
                <div className="px-6 pb-4">
                  <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">Still have questions?</p>
          <a href="#contact" className="text-primary hover:text-primary/80 font-medium transition-colors duration-200">
            Get in touch with us
          </a>
        </div>
      </div>
    </section>
  )
}
