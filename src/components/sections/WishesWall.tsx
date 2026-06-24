"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Quote } from "lucide-react"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { GlassCard } from "@/components/ui/GlassCard"

const wishes = [
  { id: 1, name: "Chopper", message: "Happy Birthday! Let's keep flying high together. Here's to more adventures!" },
  { id: 2, name: "Chopper", message: "Wishing you the happiest of birthdays. You deserve all the joy in the world." },
  { id: 3, name: "Chopper", message: "Have a spectacular day! Thanks for always being an amazing friend." },
  { id: 4, name: "Chopper", message: "Another year older, another year of being awesome. Cheers!" },
  { id: 5, name: "Chopper", message: "Hope your special day brings you all that your heart desires! Happy Birthday." },
]

export function WishesWall() {
  return (
    <section className="py-24 px-4 w-full relative z-10 overflow-hidden">
      <SectionHeading 
        title="Passenger Wishes" 
        subtitle="Messages from the people sharing this journey with you."
      />

      <div className="max-w-7xl mx-auto">
        <div className="flex gap-6 overflow-x-auto pb-12 pt-4 px-4 snap-x snap-mandatory scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
          {wishes.map((wish, index) => (
            <motion.div
              key={wish.id}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="min-w-[300px] md:min-w-[400px] snap-center"
            >
              <GlassCard className="h-full relative group hover:bg-slate-900/40 transition-colors">
                <Quote className="absolute top-6 right-6 w-8 h-8 text-sky-blue/20 group-hover:text-sky-blue/40 transition-colors" />
                <div className="mb-6">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-navy to-slate-800 flex items-center justify-center border border-slate-700 shadow-inner">
                    <span className="font-bold text-sky-blue">{wish.name.charAt(0)}</span>
                  </div>
                </div>
                <p className="text-slate-300 italic mb-6 leading-relaxed relative z-10">
                  &quot;{wish.message}&quot;
                </p>
                <div className="mt-auto">
                  <p className="font-semibold text-white tracking-wide">— {wish.name}</p>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
