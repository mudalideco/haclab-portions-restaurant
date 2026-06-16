'use client'

import Image from "next/image"
import { motion } from "framer-motion"

export function SignatureDish() {
  return (
    <section id="signature" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-foreground mb-4">
            Our Signature Dish
          </h2>
          <p className="text-lg text-muted-foreground">
            The dish that made us famous - generously portioned and perfectly seasoned
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl"
          >
            <Image
              src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1200&auto=format&fit=crop"
              alt="Signature Luwombo dish with banana leaves"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
            className="space-y-4"
          >
            <h3 className="text-3xl font-playfair font-bold text-foreground">
              Luwombo Special
            </h3>
            <p className="text-muted-foreground">
              Our signature Luwombo combines traditional Ugandan flavors with generous portions.
              Slow-cooked in banana leaves with tender chicken, beef, or fish, served with
              matoke and fresh vegetables from local markets.
            </p>
            <ul className="space-y-2 text-foreground">
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary" />
                Made fresh daily with local ingredients
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary" />
                Served with traditional matoke
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary" />
                Generous family-sized portions
              </li>
            </ul>
            <a
              href="#contact"
              className="inline-block mt-6 px-8 py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary/90 transition-colors"
            >
              Order Now
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}