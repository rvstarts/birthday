"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Heart, Compass, Shield, Lightbulb, Smile, Target } from "lucide-react"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { GlassCard } from "@/components/ui/GlassCard"

const features = [
  { icon: Shield, title: "Loyal Friend", description: "Always there through thick and thin, a true co-pilot." },
  { icon: Compass, title: "Adventurous", description: "Always ready to explore new places and try new things." },
  { icon: Heart, title: "Supportive", description: "Lifting others up and being the wind beneath their wings." },
  { icon: Lightbulb, title: "Inspiring", description: "Sparking great ideas and motivating everyone around." },
  { icon: Smile, title: "Funny", description: "Bringing joy and endless laughter to every flight." },
  { icon: Target, title: "Ambitious", description: "Always aiming high and reaching for the stars." },
]

export function FeaturesSection() {
  return (
    <section className="py-24 px-4 w-full relative z-10">
      <SectionHeading 
        title="Why Aeroplane is Special" 
        subtitle="The qualities that make you an amazing person and friend."
      />

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, index) => {
          const Icon = feature.icon
          return (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <GlassCard interactive className="h-full group">
                <div className="w-14 h-14 rounded-2xl bg-sky-blue/10 flex items-center justify-center mb-6 border border-sky-blue/20 group-hover:bg-sky-blue/20 transition-colors duration-300">
                  <Icon className="w-7 h-7 text-sky-blue group-hover:text-gold transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                <p className="text-slate-400 leading-relaxed">
                  {feature.description}
                </p>
              </GlassCard>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
