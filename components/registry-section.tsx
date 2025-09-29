import { Gift, Heart, ExternalLink, DollarSign } from "lucide-react"
import { Button } from "@/components/ui/button"

export function RegistrySection() {
  const registries = [
    {
      name: "Williams Sonoma",
      description: "Kitchen essentials and home goods for our new life together",
      url: "https://www.williams-sonoma.com",
      icon: "/williams-sonoma-logo.png",
      color: "bg-blue-50 border-blue-200",
    },
    {
      name: "Crate & Barrel",
      description: "Modern furniture and decor for our home",
      url: "https://www.crateandbarrel.com",
      icon: "/crate-barrel-logo.png",
      color: "bg-green-50 border-green-200",
    },
    {
      name: "Amazon",
      description: "Everyday essentials and wish list items",
      url: "https://www.amazon.com",
      icon: "/amazon-logo.png",
      color: "bg-orange-50 border-orange-200",
    },
  ]

  return (
    <section id="registry" className="py-20 bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl sm:text-5xl font-light text-foreground mb-6 text-balance">
            Gift Registry
          </h2>
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-px bg-primary w-16"></div>
            <Gift className="h-5 w-5 text-primary" />
            <div className="h-px bg-primary w-16"></div>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Your presence at our wedding is the greatest gift of all. For those who have asked, we've registered at a
            few of our favorite stores to help us start our new life together.
          </p>
        </div>

        {/* Registry Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {registries.map((registry, index) => (
            <div
              key={index}
              className={`bg-card rounded-lg p-6 border border-border shadow-sm hover:shadow-md transition-shadow duration-300`}
            >
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Gift className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-serif text-xl text-foreground mb-3">{registry.name}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">{registry.description}</p>
                <Button className="w-full bg-transparent" variant="outline">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  View Registry
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Honeymoon Fund */}
        <div className="bg-secondary/30 rounded-lg p-8 text-center">
          <div className="max-w-2xl mx-auto">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="h-10 w-10 text-primary fill-current" />
            </div>
            <h3 className="font-serif text-2xl text-foreground mb-4">Honeymoon Fund</h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              We're planning an amazing honeymoon adventure to Italy! If you'd prefer to contribute to our travel
              memories rather than a physical gift, we'd be incredibly grateful for any contribution to our honeymoon
              fund.
            </p>
            <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <DollarSign className="h-4 w-4 mr-2" />
                Contribute to Honeymoon
              </Button>
              <Button variant="outline" size="lg">
                Learn About Our Trip
              </Button>
            </div>
          </div>
        </div>

        {/* Additional Message */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground italic">
            "The best gifts are those that come from the heart. Thank you for being part of our special day!"
          </p>
          <p className="text-muted-foreground mt-2">- Sarah & Michael</p>
        </div>
      </div>
    </section>
  )
}
