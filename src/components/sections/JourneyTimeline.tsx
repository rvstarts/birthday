"use client"

import * as React from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Plane, MapPin } from "lucide-react"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { GlassCard } from "@/components/ui/GlassCard"

const milestones = [
  { year: "2022", title: "First Adventure", description: "When our amazing journey together began." },
  { year: "2023", title: "Great Memories", description: "Countless laughs, stories, and unforgettable moments." },
  { year: "2024", title: "New Destinations", description: "Exploring new horizons and growing stronger." },
  { year: "2025", title: "Bigger Dreams", description: "Setting our sights on even greater achievements." },
  { year: "2026", title: "Next Takeoff", description: "Celebrating today and preparing for the best year yet." },
]

export function JourneyTimeline() {
  const containerRef = React.useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  })

  const planeY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"])

  return (
    <section className="py-24 px-4 w-full relative z-10" ref={containerRef}>
      <SectionHeading 
        title="Flight Route" 
        subtitle="Looking back at the amazing milestones of our journey."
      />

      <div className="max-w-4xl mx-auto relative mt-16">
        {/* The Route Line */}
        <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-slate-800 rounded-full -translate-x-1/2">
          <motion.div 
            className="absolute top-0 w-full bg-gradient-to-b from-sky-blue to-gold rounded-full origin-top"
            style={{ scaleY: scrollYProgress }}
          />
        </div>

        {/* Animated Plane along the line */}
        <motion.div 
          className="absolute left-8 md:left-1/2 -translate-x-1/2 z-20 text-sky-blue"
          style={{ top: planeY }}
        >
          <Plane className="w-8 h-8 -translate-y-1/2 drop-shadow-[0_0_10px_rgba(56,189,248,0.8)] fill-navy rotate-180" />
        </motion.div>

        {/* Milestones */}
        <div className="space-y-16 md:space-y-24 relative z-10">
          {milestones.map((milestone, index) => {
            const isEven = index % 2 === 0
            return (
              <div key={milestone.year} className={`flex flex-col md:flex-row items-center gap-8 ${isEven ? 'md:flex-row-reverse' : ''}`}>
                {/* Space for the opposite side on desktop */}
                <div className="hidden md:block flex-1" />
                
                {/* Node icon */}
                <div className="absolute left-8 md:left-1/2 -translate-x-1/2 flex items-center justify-center">
                  <div className="w-4 h-4 rounded-full bg-slate-900 border-2 border-sky-blue z-10" />
                </div>

                {/* Content Card */}
                <motion.div 
                  initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, type: "spring", bounce: 0.3 }}
                  className="flex-1 w-full pl-20 md:pl-0"
                >
                  <GlassCard interactive className={`relative ${isEven ? 'md:ml-12' : 'md:mr-12'}`}>
                    <div className="absolute -top-4 -right-4 md:-left-4 md:right-auto bg-gold text-navy font-bold py-1 px-4 rounded-full text-sm flex items-center gap-1 shadow-lg">
                      <MapPin className="w-4 h-4" />
                      {milestone.year}
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">{milestone.title}</h3>
                    <p className="text-slate-300">{milestone.description}</p>
                  </GlassCard>
                </motion.div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
