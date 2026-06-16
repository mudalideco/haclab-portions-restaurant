'use client'

import { motion } from "framer-motion"

const brands = [
  { name: "Coca-Cola" },
  { name: "Pepsi" },
  { name: "Heineken" },
]

export function Brands() {
  return (
    <section className="py-12 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center gap-6"
        >
          <p className="text-sm uppercase tracking-wider text-muted-foreground">
            Serving Premium Beverages
          </p>
          <div className="flex items-center justify-center gap-12 flex-wrap">
            {brands.map((brand, index) => (
              <motion.span
                key={brand.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-foreground/60 font-medium hover:text-primary transition-colors"
              >
                {brand.name}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}