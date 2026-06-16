'use client'

import { motion } from 'framer-motion'

export function ParallaxLayer({ children, depth = 0.2, className }: { children: React.ReactNode; depth?: number; className?: string }) {
  // Organic motion: subtle scale and translate on load/view with depth factor
  return (
    <motion.div
      className={className}
      initial={{ scale: 1 + (depth * 0.05), y: 20 * depth }}
      whileInView={{ scale: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ 
        type: 'spring', 
        stiffness: 80, 
        damping: 20,
        delay: 0.2 
      }}
    >
      {children}
    </motion.div>
  )
}