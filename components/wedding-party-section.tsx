export function WeddingPartySection() {
  const bridesmaids = [
    {
      name: "Emma Johnson",
      role: "Maid of Honor",
      relationship: "Sister",
      description: "Sarah's younger sister and best friend since childhood.",
      image: "/bridesmaid-portrait-elegant.jpg",
    },
    {
      name: "Jessica Chen",
      role: "Bridesmaid",
      relationship: "College Roommate",
      description: "Sarah's college roommate and partner in countless adventures.",
      image: "/bridesmaid-portrait-elegant.jpg",
    },
    {
      name: "Amanda Rodriguez",
      role: "Bridesmaid",
      relationship: "Work Colleague",
      description: "Sarah's colleague who became a dear friend over the years.",
      image: "/bridesmaid-portrait-elegant.jpg",
    },
  ]

  const groomsmen = [
    {
      name: "David Thompson",
      role: "Best Man",
      relationship: "Brother",
      description: "Michael's older brother and lifelong mentor.",
      image: "/groomsman-portrait-elegant.jpg",
    },
    {
      name: "James Wilson",
      role: "Groomsman",
      relationship: "Best Friend",
      description: "Michael's best friend since high school and adventure buddy.",
      image: "/groomsman-portrait-elegant.jpg",
    },
    {
      name: "Ryan Martinez",
      role: "Groomsman",
      relationship: "College Friend",
      description: "Michael's college friend and business partner.",
      image: "/groomsman-portrait-elegant.jpg",
    },
  ]

  return (
    <section id="party" className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl sm:text-5xl font-light text-foreground mb-6 text-balance">
            Our Wedding Party
          </h2>
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-px bg-primary w-16"></div>
            <div className="w-2 h-2 bg-primary rounded-full"></div>
            <div className="h-px bg-primary w-16"></div>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            We're surrounded by the most amazing people who have supported us throughout our journey. Meet the special
            friends and family who will be standing with us on our big day.
          </p>
        </div>

        {/* Bridesmaids */}
        <div className="mb-20">
          <h3 className="font-serif text-3xl text-center text-foreground mb-12">Bridesmaids</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {bridesmaids.map((person, index) => (
              <div key={index} className="text-center group">
                <div className="relative mb-6 overflow-hidden rounded-lg">
                  <img
                    src={person.image || "/placeholder.svg"}
                    alt={person.name}
                    className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <h4 className="font-serif text-xl text-foreground mb-1">{person.name}</h4>
                <p className="text-primary font-medium mb-2">{person.role}</p>
                <p className="text-sm text-muted-foreground mb-3">{person.relationship}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{person.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Groomsmen */}
        <div>
          <h3 className="font-serif text-3xl text-center text-foreground mb-12">Groomsmen</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {groomsmen.map((person, index) => (
              <div key={index} className="text-center group">
                <div className="relative mb-6 overflow-hidden rounded-lg">
                  <img
                    src={person.image || "/placeholder.svg"}
                    alt={person.name}
                    className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <h4 className="font-serif text-xl text-foreground mb-1">{person.name}</h4>
                <p className="text-primary font-medium mb-2">{person.role}</p>
                <p className="text-sm text-muted-foreground mb-3">{person.relationship}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{person.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
