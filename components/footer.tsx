import { Heart } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px bg-primary-foreground/30 w-16"></div>
            <Heart className="h-6 w-6 fill-current" />
            <div className="h-px bg-primary-foreground/30 w-16"></div>
          </div>

          <h3 className="font-serif text-2xl mb-4">Sarah & Michael</h3>
          <p className="text-primary-foreground/80 mb-6">June 15, 2025 • Napa Valley, California</p>

          <div className="space-y-2 text-sm text-primary-foreground/70">
            <p>Thank you for being part of our love story</p>
            <p>We can't wait to celebrate with you!</p>
          </div>

          <div className="mt-8 pt-8 border-t border-primary-foreground/20">
            <p className="text-xs text-primary-foreground/60">© 2025 Sarah & Michael Wedding. Made with love.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
