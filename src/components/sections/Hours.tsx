import { Clock } from "lucide-react"

const hours = [
  { day: "Monday - Friday", open: "8:00 AM", close: "10:00 PM" },
  { day: "Saturday", open: "8:00 AM", close: "11:00 PM" },
  { day: "Sunday", open: "9:00 AM", close: "9:00 PM" },
]

export function Hours() {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-3 justify-center mb-8">
            <Clock className="w-6 h-6 text-primary" />
            <h2 className="text-3xl font-playfair font-bold text-foreground">
              Opening Hours
            </h2>
          </div>

          <div className="bg-surface rounded-2xl p-8 shadow-lg">
            <div className="space-y-4">
              {hours.map((hour) => (
                <div key={hour.day} className="flex justify-between items-center py-3 border-b border-muted last:border-0">
                  <span className="text-foreground font-medium">{hour.day}</span>
                  <span className="text-muted-foreground">
                    {hour.open} - {hour.close}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}