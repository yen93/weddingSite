import { MapPin, Car, Plane, Phone, ExternalLink, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"

export function TravelSection() {
  const hotels = [
    {
      name: "Auberge du Soleil",
      category: "Luxury Resort",
      distance: "0 miles from venue",
      description: "Our wedding venue also offers beautiful accommodations with vineyard views.",
      amenities: ["Spa", "Pool", "Restaurant", "Vineyard Views"],
      phone: "(707) 963-1211",
      website: "https://aubergedusoleil.com",
      bookingCode: "SARAH-MICHAEL-2025",
      rate: "$450-650/night",
    },
    {
      name: "Meadowood Napa Valley",
      category: "Luxury Resort",
      distance: "8 miles from venue",
      description: "Elegant resort nestled in the heart of Napa Valley with world-class amenities.",
      amenities: ["Golf Course", "Spa", "Multiple Restaurants", "Tennis"],
      phone: "(707) 963-3646",
      website: "https://meadowood.com",
      bookingCode: "WEDDING2025",
      rate: "$400-550/night",
    },
    {
      name: "Hotel Yountville",
      category: "Boutique Hotel",
      distance: "12 miles from venue",
      description: "Charming boutique hotel in the heart of Yountville's dining district.",
      amenities: ["Restaurant", "Fitness Center", "Pet Friendly", "Walking Distance to Dining"],
      phone: "(707) 967-7900",
      website: "https://hotelyountville.com",
      bookingCode: "SM2025",
      rate: "$250-350/night",
    },
  ]

  const transportation = [
    {
      type: "Flying",
      title: "San Francisco International (SFO)",
      description: "Closest major airport, about 1.5 hours drive to Napa Valley",
      icon: Plane,
    },
    {
      type: "Flying",
      title: "Oakland International (OAK)",
      description: "Alternative airport, about 1.5 hours drive to Napa Valley",
      icon: Plane,
    },
    {
      type: "Driving",
      title: "From San Francisco",
      description: "Take Highway 101 North to Highway 37 West, then Highway 29 North",
      icon: Car,
    },
  ]

  return (
    <section id="travel" className="py-20 bg-secondary/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl sm:text-5xl font-light text-foreground mb-6 text-balance">
            Travel & Accommodations
          </h2>
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-px bg-primary w-16"></div>
            <MapPin className="h-5 w-5 text-primary" />
            <div className="h-px bg-primary w-16"></div>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            We've arranged special rates at several hotels in Napa Valley. Please book early as June is peak season!
          </p>
        </div>

        {/* Hotel Recommendations */}
        <div className="mb-16">
          <h3 className="font-serif text-3xl text-center text-foreground mb-12">Recommended Hotels</h3>
          <div className="space-y-8">
            {hotels.map((hotel, index) => (
              <div key={index} className="bg-card rounded-lg p-6 border border-border shadow-sm">
                <div className="grid lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h4 className="font-serif text-xl text-foreground mb-1">{hotel.name}</h4>
                        <p className="text-primary font-medium text-sm">{hotel.category}</p>
                        <p className="text-muted-foreground text-sm flex items-center gap-1 mt-1">
                          <MapPin className="h-3 w-3" />
                          {hotel.distance}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-foreground font-semibold">{hotel.rate}</p>
                        <p className="text-muted-foreground text-sm">per night</p>
                      </div>
                    </div>
                    <p className="text-muted-foreground leading-relaxed mb-4">{hotel.description}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {hotel.amenities.map((amenity, i) => (
                        <span key={i} className="bg-secondary text-secondary-foreground px-2 py-1 rounded text-xs">
                          {amenity}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm font-medium text-foreground mb-1">Booking Code:</p>
                      <p className="text-sm text-primary font-mono">{hotel.bookingCode}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground mb-1">Phone:</p>
                      <p className="text-sm text-muted-foreground">{hotel.phone}</p>
                    </div>
                    <Button className="w-full bg-transparent" variant="outline" size="sm">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Book Now
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Transportation */}
        <div className="mb-16">
          <h3 className="font-serif text-3xl text-center text-foreground mb-12">Getting There</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {transportation.map((option, index) => (
              <div key={index} className="bg-card rounded-lg p-6 border border-border text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <option.icon className="h-8 w-8 text-primary" />
                </div>
                <h4 className="font-serif text-lg text-foreground mb-2">{option.title}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">{option.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Information */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-card rounded-lg p-6 border border-border">
            <div className="flex items-center gap-3 mb-4">
              <Clock className="h-6 w-6 text-primary" />
              <h4 className="font-serif text-lg text-foreground">Important Dates</h4>
            </div>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Hotel Booking Deadline:</span>
                <span className="text-foreground font-medium">May 1, 2025</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Check-in:</span>
                <span className="text-foreground font-medium">June 14, 2025</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Check-out:</span>
                <span className="text-foreground font-medium">June 16, 2025</span>
              </div>
            </div>
          </div>

          <div className="bg-card rounded-lg p-6 border border-border">
            <div className="flex items-center gap-3 mb-4">
              <Phone className="h-6 w-6 text-primary" />
              <h4 className="font-serif text-lg text-foreground">Need Help?</h4>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4">
              If you need assistance with travel arrangements or have questions about accommodations, please don't
              hesitate to reach out.
            </p>
            <Button variant="outline" size="sm" className="w-full bg-transparent">
              Contact Us
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
