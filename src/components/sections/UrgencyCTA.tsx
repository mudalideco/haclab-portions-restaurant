'use client'

import { motion } from "framer-motion"
import { Zap } from "lucide-react"

export function UrgencyCTA() {
  return (
    <section className="py-16 bg-primary">
      <div className="container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <Zap className="w-6 h-6 text-white" />
            <span className="text-sm uppercase tracking-wider text-white/80 font-medium">
              Same-Day Reservations Available
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-playfair font-bold text-white mb-4">
            Large Group? No Problem!
          </h2>
          <p className="text-white/90 mb-8">
            Our pool area can accommodate up to 50 guests. Call now for same-day
            reservations for birthday parties and family gatherings.
          </p>
          <a
            href="https://wa.me/256754838494"
            className="inline-flex h-14 items-center justify-center rounded-xl bg-white px-10 text-lg font-medium text-primary shadow-lg transition-all hover:bg-white/90"
          >
            WhatsApp Now - +256 754 838494
          </a>
        </motion.div>
      </div>
    </section>
  )
}