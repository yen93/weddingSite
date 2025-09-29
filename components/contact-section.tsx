import { Mail, Phone, MessageSquare, Instagram, Facebook } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ContactSection() {
  return (
    <section id="contact" className="py-20 bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl sm:text-5xl font-light text-foreground mb-6 text-balance">Get in Touch</h2>
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-px bg-primary w-16"></div>
            <MessageSquare className="h-5 w-5 text-primary" />
            <div className="h-px bg-primary w-16"></div>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Have questions about the wedding? Need help with travel arrangements? We're here to help make sure your
            experience is perfect.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="font-serif text-2xl text-foreground mb-6">Contact the Couple</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Email</p>
                    <a
                      href="mailto:sarah.michael.wedding@gmail.com"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      sarah.michael.wedding@gmail.com
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Phone</p>
                    <a
                      href="tel:+1-555-123-4567"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      (555) 123-4567
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-serif text-2xl text-foreground mb-6">Wedding Planner</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-secondary/50 rounded-full flex items-center justify-center">
                    <Mail className="h-6 w-6 text-secondary-foreground" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Emily Rodriguez</p>
                    <a
                      href="mailto:emily@napavalleyevents.com"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      emily@napavalleyevents.com
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-secondary/50 rounded-full flex items-center justify-center">
                    <Phone className="h-6 w-6 text-secondary-foreground" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Direct Line</p>
                    <a
                      href="tel:+1-707-555-0123"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      (707) 555-0123
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Social Media & Hashtag */}
          <div className="space-y-8">
            <div>
              <h3 className="font-serif text-2xl text-foreground mb-6">Follow Our Journey</h3>
              <div className="space-y-6">
                <div className="bg-card rounded-lg p-6 border border-border text-center">
                  <h4 className="font-medium text-foreground mb-2">Wedding Hashtag</h4>
                  <p className="text-2xl font-mono text-primary mb-4">#SarahAndMichael2025</p>
                  <p className="text-sm text-muted-foreground">Share your photos and memories using our hashtag!</p>
                </div>

                <div className="flex gap-4 justify-center">
                  <Button variant="outline" size="sm" className="bg-transparent">
                    <Instagram className="h-4 w-4 mr-2" />
                    Instagram
                  </Button>
                  <Button variant="outline" size="sm" className="bg-transparent">
                    <Facebook className="h-4 w-4 mr-2" />
                    Facebook
                  </Button>
                </div>
              </div>
            </div>

            <div className="bg-secondary/30 rounded-lg p-6">
              <h4 className="font-serif text-lg text-foreground mb-4">Live Stream</h4>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                For those who can't join us in person, we'll be live streaming the ceremony. The link will be shared
                with registered guests closer to the wedding date.
              </p>
              <Button variant="outline" size="sm" className="w-full bg-transparent">
                Request Live Stream Access
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
