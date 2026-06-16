'use client'

import Image from "next/image"
import { motion } from "framer-motion"

export function About() {
  return (
    <section id="about" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-foreground mb-4">
            Our Neighborhood Gathering Place
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-4"
          >
            <p className="text-foreground leading-relaxed">
              Portions Restaurant was born from a simple idea: everyone deserves a place where
              they feel welcome, where families can gather without worry, and where every plate
              is served with genuine care.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Our journey started in 2022 when we noticed Kyanja needed a space that could
              accommodate large groups without compromising comfort. Today, our poolside area
              hosts birthday parties, family celebrations, and casual dinners for up to 50 guests.
            </p>
            <p className="text-foreground leading-relaxed">
              We source our ingredients from local markets daily, ensuring every dish — from
              our signature Luwombo to our weekend grills — carries the authentic taste of Uganda.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[400px] rounded-2xl overflow-hidden"
          >
            <Image
              src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1200&auto=format&fit=crop"
              alt="Restaurant team preparing generous portions"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}