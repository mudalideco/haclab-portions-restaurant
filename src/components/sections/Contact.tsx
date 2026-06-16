'use client'

import { useState } from "react"
import { motion } from "framer-motion"
import { Send } from "lucide-react"

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    partySize: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setSubmitted(true)
    setIsSubmitting(false)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <section id="contact" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-foreground mb-4">
            Reserve Your Table
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Call or WhatsApp us to book. We&apos;ll get back within minutes.
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-primary/10 rounded-2xl p-8 text-center"
            >
              <h3 className="text-2xl font-playfair font-bold text-foreground mb-2">
                Thank You!
              </h3>
              <p className="text-muted-foreground">
                We&apos;ve received your reservation request. We&apos;ll confirm via WhatsApp shortly.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-surface border border-muted focus:border-primary focus:outline-none"
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-surface border border-muted focus:border-primary focus:outline-none"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <input
                  type="date"
                  name="date"
                  required
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-surface border border-muted focus:border-primary focus:outline-none"
                />
                <input
                  type="time"
                  name="time"
                  required
                  value={formData.time}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-surface border border-muted focus:border-primary focus:outline-none"
                />
              </div>

              <select
                name="partySize"
                required
                value={formData.partySize}
                onChange={(e) => setFormData({ ...formData, partySize: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-surface border border-muted focus:border-primary focus:outline-none"
              >
                <option value="">Party Size</option>
                <option value="1-2">1-2 People</option>
                <option value="3-5">3-5 People</option>
                <option value="6-10">6-10 People</option>
                <option value="10+">10+ People (Pool Area)</option>
              </select>

              <textarea
                name="message"
                placeholder="Special Requests (optional)"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl bg-surface border border-muted focus:border-primary focus:outline-none resize-none"
              />

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex h-14 items-center justify-center rounded-xl bg-primary text-white font-medium hover:bg-primary/90 transition-colors disabled:opacity-50"
              >
                {isSubmitting ? (
                  "Sending..."
                ) : (
                  <>
                    Send Reservation <Send className="w-4 h-4 ml-2" />
                  </>
                )}
              </button>

              <p className="text-center text-sm text-muted-foreground">
                Or WhatsApp us directly at{" "}
                <a href="https://wa.me/256754838494" className="text-primary hover:underline">
                  +256 754 838494
                </a>
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}