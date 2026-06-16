import Link from "next/link"
import { Phone, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="font-playfair font-bold text-2xl text-white mb-4">Portions</h3>
            <p className="text-white/70 mb-4">
              Generous portions, poolside moments. Your neighborhood gathering place in Kyanja.
            </p>
            <div className="flex items-center gap-3">
              <span className="text-primary font-semibold">@portionsug</span>
            </div>
          </div>

          <div>
            <h4 className="font-playfair font-bold text-lg text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/#signature" className="text-white/70 hover:text-white transition-colors">
                  Signature Dish
                </Link>
              </li>
              <li>
                <Link href="/#menu" className="text-white/70 hover:text-white transition-colors">
                  Menu
                </Link>
              </li>
              <li>
                <Link href="/#location" className="text-white/70 hover:text-white transition-colors">
                  Location
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-playfair font-bold text-lg text-white mb-4">Contact</h4>
            <div className="space-y-3 text-white/70">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>+256 754 838494</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-1" />
                <span>Kisaasi Kyanja Road, Kampala, Uganda</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center">
          <p className="text-sm text-white/50">
            Powered by{" "}
            <a
              href="https://haclab.net"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline font-medium"
            >
              Haclab Co Ltd
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}