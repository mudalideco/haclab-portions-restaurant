'use client'

import { useState } from "react"
import { motion } from "framer-motion"
import { ChevronDown } from "lucide-react"

const faqs = [
  {
    question: "Do you need reservations for the pool area?",
    answer: "Yes, especially for groups larger than 6. We recommend booking at least 24 hours in advance for weekend pool access.",
  },
  {
    question: "Is the pool accessible for children?",
    answer: "Absolutely! Our pool area is family-friendly with shallow sections for kids. Lifeguard services are available on weekends.",
  },
  {
    question: "What's your minimum order for pool area dining?",
    answer: "No minimum order required. You can order from our full menu while enjoying the poolside seating.",
  },
  {
    question: "Do you offer catering or delivery?",
    answer: "We focus on dine-in experiences but can arrange large orders for pickup. Contact us for special arrangements.",
  },
  {
    question: "Is parking available?",
    answer: "Yes, we have spacious parking for up to 30 cars. Street parking is also available along Kyanja Road.",
  },
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="faq" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-foreground mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Answers to common questions about dining with us
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={faq.question}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-surface rounded-xl overflow-hidden shadow-sm"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full p-6 text-left flex items-center justify-between hover:bg-muted/50 transition-colors"
              >
                <span className="font-medium text-foreground">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-primary transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="px-6 pb-6">
                  <p className="text-muted-foreground">{faq.answer}</p>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}