'use client'

import { motion } from "framer-motion"
import { Coffee, UtensilsCrossed, Fish, Drumstick, Salad, Cake } from "lucide-react"

const menuCategories = [
  {
    icon: Drumstick,
    name: "Local Favorites",
    description: "Traditional Ugandan dishes with generous portions",
    items: ["Luwombo", "Matoke", "Posho", "Beans G-nuts"],
  },
  {
    icon: Coffee,
    name: "Breakfast",
    description: "Start your day right",
    items: ["English Breakfast", "Ugandan Tea", "Rolex", "Kikomando"],
  },
  {
    icon: UtensilsCrossed,
    name: "Main Course",
    description: "Hearty meals for everyone",
    items: ["Grilled Fish", "Beef Stew", "Chicken Curry", "Vegetable Pilau"],
  },
  {
    icon: Fish,
    name: "From the Grill",
    description: "Fresh from our charcoal grill",
    items: ["Grilled Tilapia", "Beef Skewers", "Chicken Thighs", "Pork Ribs"],
  },
  {
    icon: Salad,
    name: "Fresh Salads",
    description: "Crisp and healthy options",
    items: ["Garden Salad", "Avocado Salad", "Coleslaw", "Tomato Salad"],
  },
  {
    icon: Cake,
    name: "Desserts",
    description: "Sweet endings to your meal",
    items: ["Fruits", "Cake", "Ice Cream", "Samosas"],
  },
]

export function MenuPreview() {
  return (
    <section id="menu" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-foreground mb-4">
            All-Day Delights
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From traditional Ugandan favorites to international cuisine, we have something
            for everyone in generous portions.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {menuCategories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
              className="bg-surface rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 rounded-xl bg-primary/10">
                  <category.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-playfair font-bold text-xl text-foreground">
                  {category.name}
                </h3>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                {category.description}
              </p>
              <ul className="space-y-1">
                {category.items.map((item) => (
                  <li key={item} className="text-sm text-foreground flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}