'use client'

import { motion } from "framer-motion"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Sarah N.",
    rating: 5,
    text: "Perfect spot for family gatherings! The pool area is beautiful and the portions are truly generous. Kids love it here.",
    date: "2 weeks ago",
  },
  {
    name: "Michael K.",
    rating: 5,
    text: "Best Luwombo in Kyanja! We hosted 20 people for my daughter's birthday and everything was perfect.",
    date: "1 month ago",
  },
  {
    name: "Grace T.",
    rating: 4,
    text: "Cozy atmosphere and great food. The pool sitting area makes it special for large groups.",
    date: "2 months ago",
  },
]

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-foreground mb-4">
            What Families Say
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real experiences from our valued guests
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="bg-surface rounded-2xl p-6 shadow-lg"
            >
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${i < testimonial.rating ? 'fill-primary text-primary' : 'text-muted'}`}
                  />
                ))}
              </div>
              <p className="text-foreground mb-4 italic">
                &quot;{testimonial.text}&quot;
              </p>
              <p className="text-sm text-muted-foreground">
                — {testimonial.name} • {testimonial.date}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}