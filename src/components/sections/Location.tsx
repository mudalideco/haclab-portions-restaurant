import { MapPin, Phone } from "lucide-react"

export function Location() {
  return (
    <section id="location" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-foreground mb-4">
              Find Us in Kyanja
            </h2>
            <p className="text-lg text-muted-foreground">
              Located on Kisaasi Kyanja Road, easily accessible from the main road
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div>
                <h3 className="font-playfair font-bold text-2xl text-foreground mb-4">
                  Location Details
                </h3>
                <address className="not-italic space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-primary mt-1" />
                    <div>
                      <p className="text-foreground font-medium">
                        Kisaasi Kyanja Road
                      </p>
                      <p className="text-muted-foreground">
                        Kyanja, Kampala, Uganda
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-primary" />
                    <p className="text-foreground">+256 754 838494</p>
                  </div>
                </address>
              </div>

              <div>
                <h4 className="font-playfair font-bold text-lg text-foreground mb-3">
                  Nearby Landmarks
                </h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• 5 minutes from Kyanja Market</li>
                  <li>• Opposite Total Petrol Station</li>
                  <li>• Near Nexus Health Club</li>
                </ul>
              </div>
            </div>

            <div className="h-[300px] rounded-2xl overflow-hidden border border-muted bg-surface">
              <iframe
                src="https://www.openstreetmap.org/export/embed.html?bbox=32.585%2C0.345%2C32.625%2C0.365&amp;layer=mapnik&amp;marker=0.355%2C32.605"
                className="w-full h-full"
                style={{ border: 0 }}
                title="Portions Restaurant Location Map"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}