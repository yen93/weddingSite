"use client"

import { useState } from "react"
import { X, ChevronLeft, ChevronRight, Camera } from "lucide-react"
import { Button } from "@/components/ui/button"

export function GallerySection() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  const photos = [
    {
      src: "/engagement-photo-sunset-beach.jpg",
      alt: "Sarah and Michael at sunset on the beach",
      category: "Engagement",
    },
    {
      src: "/engagement-photo-vineyard.jpg",
      alt: "Couple walking through vineyard",
      category: "Engagement",
    },
    {
      src: "/engagement-photo-city-skyline.jpg",
      alt: "Sarah and Michael with city skyline background",
      category: "Engagement",
    },
    {
      src: "/pre-wedding-photo-hiking.jpg",
      alt: "Couple hiking together in mountains",
      category: "Adventures",
    },
    {
      src: "/pre-wedding-photo-cooking.jpg",
      alt: "Sarah and Michael cooking together",
      category: "Daily Life",
    },
    {
      src: "/engagement-photo-proposal.jpg",
      alt: "The proposal moment at Half Moon Bay",
      category: "Proposal",
    },
    {
      src: "/pre-wedding-photo-travel.jpg",
      alt: "Couple traveling together",
      category: "Adventures",
    },
    {
      src: "/engagement-photo-formal.jpg",
      alt: "Formal engagement portrait",
      category: "Engagement",
    },
    {
      src: "/pre-wedding-photo-pets.jpg",
      alt: "Sarah and Michael with their dog",
      category: "Daily Life",
    },
  ]

  const openLightbox = (index: number) => {
    setSelectedImage(index)
  }

  const closeLightbox = () => {
    setSelectedImage(null)
  }

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % photos.length)
    }
  }

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === 0 ? photos.length - 1 : selectedImage - 1)
    }
  }

  return (
    <section id="gallery" className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl sm:text-5xl font-light text-foreground mb-6 text-balance">Our Gallery</h2>
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-px bg-primary w-16"></div>
            <Camera className="h-5 w-5 text-primary" />
            <div className="h-px bg-primary w-16"></div>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            A collection of our favorite moments together, from our engagement photos to everyday adventures that have
            shaped our love story.
          </p>
        </div>

        {/* Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {photos.map((photo, index) => (
            <div
              key={index}
              className="relative group cursor-pointer overflow-hidden rounded-lg aspect-square"
              onClick={() => openLightbox(index)}
            >
              <img
                src={photo.src || "/placeholder.svg"}
                alt={photo.alt}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-white/90 rounded-full p-3">
                    <Camera className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-white text-sm font-medium">{photo.category}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox */}
        {selectedImage !== null && (
          <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
            <div className="relative max-w-4xl max-h-full">
              <img
                src={photos[selectedImage].src || "/placeholder.svg"}
                alt={photos[selectedImage].alt}
                className="max-w-full max-h-full object-contain"
              />

              {/* Close button */}
              <Button
                variant="ghost"
                size="sm"
                className="absolute top-4 right-4 text-white hover:bg-white/20"
                onClick={closeLightbox}
              >
                <X className="h-6 w-6" />
              </Button>

              {/* Navigation buttons */}
              <Button
                variant="ghost"
                size="sm"
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20"
                onClick={prevImage}
              >
                <ChevronLeft className="h-8 w-8" />
              </Button>

              <Button
                variant="ghost"
                size="sm"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20"
                onClick={nextImage}
              >
                <ChevronRight className="h-8 w-8" />
              </Button>

              {/* Image info */}
              <div className="absolute bottom-4 left-4 right-4 text-center">
                <p className="text-white text-sm bg-black/50 rounded px-3 py-1 inline-block">
                  {selectedImage + 1} of {photos.length} - {photos[selectedImage].category}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
