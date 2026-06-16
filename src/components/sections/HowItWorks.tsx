'use client'

import { motion } from "framer-motion"
import { Calendar, Users, Utensils } from "lucide-react"

const steps = [
  {
    icon: Calendar,
    title: "Reserve Your Spot",
    description: "Call us or WhatsApp to book a table. Let us know your party size and any special arrangements.",
  },
  {
    icon: Users,
    title: "Choose Your Area",
    description: "Select indoor dining, poolside seating, or our garden area for larger groups.",
  },
  {
    icon: Utensils,
    title: "Enjoy Your Meal",
    description: "Arrive and relax. Our team will serve generous portions with a smile.",
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-foreground mb-4">
            How It Works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Three simple steps to enjoy generous portions in our welcoming space
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2, ease: "easeOut" }}
                className="text-center"
              >
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <step.icon className="w-10 h-10 text-primary" />
                </div>
                <h3 className="text-xl font-playfair font-bold text-foreground mb-3">
                  {step.title}
                </h3>
                <p className="text-muted-foreground">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}