import { Clock, MapPin, Calendar, Music } from "lucide-react"
import { Button } from "@/components/ui/button"

export function EventDetailsSection() {
  const events = [
    {
      title: "Wedding Ceremony",
      time: "4:00 PM",
      location: "Auberge du Soleil",
      address: "180 Rutherford Hill Rd, Rutherford, CA 94573",
      description: "Join us as we exchange vows surrounded by the beautiful Napa Valley vineyards.",
      mapUrl:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3142.8234567890123!2d-122.4194352!3d38.4732123!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzjCsDI4JzIzLjYiTiAxMjLCsDI1JzA5LjkiVw!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus",
      icon: Calendar,
      color: "bg-primary/10 text-primary",
    },
    {
      title: "Cocktail Hour",
      time: "5:00 PM - 6:00 PM",
      location: "Auberge du Soleil Terrace",
      address: "180 Rutherford Hill Rd, Rutherford, CA 94573",
      description: "Celebrate with cocktails and hors d'oeuvres while enjoying stunning valley views.",
      mapUrl:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3142.8234567890123!2d-122.4194352!3d38.4732123!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzjCsDI4JzIzLjYiTiAxMjLCsDI1JzA5LjkiVw!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus",
      icon: Clock,
      color: "bg-secondary text-secondary-foreground",
    },
    {
      title: "Reception Dinner",
      time: "6:30 PM - 10:00 PM",
      location: "Auberge du Soleil Restaurant",
      address: "180 Rutherford Hill Rd, Rutherford, CA 94573",
      description: "Enjoy a multi-course dinner featuring local Napa Valley cuisine and wines.",
      mapUrl:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3142.8234567890123!2d-122.4194352!3d38.4732123!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzjCsDI4JzIzLjYiTiAxMjLCsDI1JzA5LjkiVw!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus",
      icon: MapPin,
      color: "bg-accent text-accent-foreground",
    },
    {
      title: "Dancing & After Party",
      time: "10:00 PM - 1:00 AM",
      location: "Auberge du Soleil Ballroom",
      address: "180 Rutherford Hill Rd, Rutherford, CA 94573",
      description: "Dance the night away with live music and celebrate until the early hours.",
      mapUrl:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3142.8234567890123!2d-122.4194352!3d38.4732123!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzjCsDI4JzIzLjYiTiAxMjLCsDI1JzA5LjkiVw!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus",
      icon: Music,
      color: "bg-muted text-muted-foreground",
    },
  ]

  return (
    <section id="details" className="py-20 bg-secondary/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl sm:text-5xl font-light text-foreground mb-6 text-balance">
            Wedding Day Schedule
          </h2>
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-px bg-primary w-16"></div>
            <Calendar className="h-5 w-5 text-primary" />
            <div className="h-px bg-primary w-16"></div>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Join us for a full day of celebration in the heart of Napa Valley. Here's everything you need to know about
            our wedding day timeline and locations.
          </p>
        </div>

        <div className="space-y-12">
          {events.map((event, index) => (
            <div key={index} className="grid lg:grid-cols-2 gap-8 items-center">
              <div className={`${index % 2 === 1 ? "lg:order-2" : ""}`}>
                <div className="bg-card rounded-lg p-8 shadow-sm border border-border">
                  <div className="flex items-start gap-4 mb-6">
                    <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full ${event.color}`}>
                      <event.icon className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-serif text-2xl text-foreground mb-2">{event.title}</h3>
                      <p className="text-primary font-semibold text-lg mb-1">{event.time}</p>
                      <div className="flex items-center gap-2 text-muted-foreground mb-4">
                        <MapPin className="h-4 w-4" />
                        <span className="font-medium">{event.location}</span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-4">{event.address}</p>
                      <p className="text-muted-foreground leading-relaxed mb-6">{event.description}</p>
                      <Button variant="outline" size="sm" className="w-full sm:w-auto bg-transparent">
                        <MapPin className="h-4 w-4 mr-2" />
                        Get Directions
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              <div className={`${index % 2 === 1 ? "lg:order-1" : ""}`}>
                <div className="relative rounded-lg overflow-hidden shadow-lg">
                  <iframe
                    src={event.mapUrl}
                    width="100%"
                    height="300"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full"
                  ></iframe>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Information */}
        <div className="mt-16 bg-card rounded-lg p-8 border border-border">
          <h3 className="font-serif text-2xl text-foreground mb-6 text-center">Important Details</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-semibold text-foreground mb-3">Dress Code</h4>
              <p className="text-muted-foreground leading-relaxed">
                Cocktail attire requested. The ceremony will be outdoors on grass, so please consider your footwear
                accordingly.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-3">Weather</h4>
              <p className="text-muted-foreground leading-relaxed">
                June in Napa Valley is typically warm and sunny. We recommend bringing a light jacket for the evening
                celebration.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-3">Parking</h4>
              <p className="text-muted-foreground leading-relaxed">
                Complimentary valet parking will be available at the venue. Please arrive 30 minutes before the
                ceremony.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-3">Photography</h4>
              <p className="text-muted-foreground leading-relaxed">
                We'll have a professional photographer, but we encourage you to share your photos using our hashtag
                #SarahAndMichael2025.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
