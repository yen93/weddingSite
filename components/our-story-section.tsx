import { Heart, Calendar, MapPin } from "lucide-react"

export function OurStorySection() {
  const milestones = [
    {
      year: "2019",
      title: "First Meeting",
      description: "We met at a coffee shop in downtown San Francisco on a rainy Tuesday morning.",
      icon: Heart,
    },
    {
      year: "2021",
      title: "First Adventure",
      description: "Our first trip together to Yosemite National Park, where we discovered our shared love for hiking.",
      icon: MapPin,
    },
    {
      year: "2023",
      title: "The Proposal",
      description: "Michael proposed during sunset at our favorite beach in Half Moon Bay.",
      icon: Calendar,
    },
  ]

  return (
    <section id="story" className="py-20 bg-secondary/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl sm:text-5xl font-light text-foreground mb-6 text-balance">
            Our Love Story
          </h2>
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-px bg-primary w-16"></div>
            <Heart className="h-5 w-5 text-primary fill-current" />
            <div className="h-px bg-primary w-16"></div>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Every love story is beautiful, but ours is our favorite. From our first meeting to this moment, every step
            has led us to each other and to this celebration of our love.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-8">
            <div>
              <h3 className="font-serif text-2xl text-foreground mb-4">How We Met</h3>
              <p className="text-muted-foreground leading-relaxed">
                It was a typical Tuesday morning when Sarah walked into her favorite coffee shop, not knowing that her
                life was about to change forever. Michael was already there, laptop open, working on his latest project.
                When Sarah accidentally bumped into his table, spilling coffee everywhere, what could have been an
                awkward moment turned into the beginning of something beautiful.
              </p>
            </div>
            <div>
              <h3 className="font-serif text-2xl text-foreground mb-4">Our Journey</h3>
              <p className="text-muted-foreground leading-relaxed">
                From that first conversation about books and travel dreams, we discovered we shared the same values, the
                same sense of humor, and the same vision for the future. Through adventures big and small, we've grown
                together, supporting each other's dreams and building something truly special.
              </p>
            </div>
          </div>
          <div className="relative">
            <img
              src="/romantic-couple-photo-engagement.jpg"
              alt="Sarah and Michael engagement photo"
              className="rounded-lg shadow-lg w-full h-[500px] object-cover"
            />
          </div>
        </div>

        {/* Timeline */}
        <div className="space-y-8">
          <h3 className="font-serif text-3xl text-center text-foreground mb-12">Our Timeline</h3>
          <div className="space-y-8">
            {milestones.map((milestone, index) => (
              <div key={index} className="flex flex-col md:flex-row items-center gap-8">
                <div className="flex-shrink-0 w-full md:w-1/4 text-center md:text-right">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                    <milestone.icon className="h-8 w-8 text-primary" />
                  </div>
                  <div className="font-serif text-2xl text-primary font-semibold">{milestone.year}</div>
                </div>
                <div className="hidden md:block w-px h-16 bg-border"></div>
                <div className="flex-1 text-center md:text-left">
                  <h4 className="font-serif text-xl text-foreground mb-2">{milestone.title}</h4>
                  <p className="text-muted-foreground leading-relaxed">{milestone.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
