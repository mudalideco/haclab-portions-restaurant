'use client'

import Image from "next/image"
import { motion } from "framer-motion"
import { ParallaxLayer } from "@/components/primitives/ParallaxLayer"

interface HeroProps {
  heading?: string
  body?: string
  ctaText?: string
  ctaHref?: string
  backgroundImage?: string
}

export function Hero({
  heading = "Generous Portions, Poolside Moments",
  body = "Cozy family restaurant in Kyanja with outdoor dining & spacious pool area for large hosting. Perfect for families, friends, and celebrations.",
  ctaText = "Reserve a Table",
  ctaHref = "#contact",
  backgroundImage = "https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=1600&auto=format&fit=crop",
}: HeroProps) {
  return (
    <section className="relative min-h-[90vh] bg-background overflow-hidden">
      <div className="container mx-auto px-4 py-20 grid md:grid-cols-2 gap-12 items-center min-h-[90vh]">
        {/* Left: Hero Image with Parallax */}
        <ParallaxLayer depth={0.2} className="relative h-[500px] md:h-[600px] rounded-2xl overflow-hidden">
          <Image
            src={backgroundImage}
            alt="Portions Restaurant pool and dining area"
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-primary/10 mix-blend-multiply" />
        </ParallaxLayer>

        {/* Right: Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col gap-6"
        >
          <h1 className="text-5xl md:text-6xl font-playfair font-bold text-foreground leading-tight">
            {heading}
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl">
            {body}
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href={ctaHref}
              className="inline-flex h-14 items-center justify-center rounded-xl bg-primary px-10 text-base font-medium text-white shadow-lg transition-all hover:bg-primary/90 hover:shadow-xl"
            >
              {ctaText}
            </a>
            <a
              href="#menu"
              className="inline-flex h-14 items-center justify-center rounded-xl bg-surface px-8 text-base font-medium text-foreground shadow-md transition-all hover:bg-muted"
            >
              View Menu
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}