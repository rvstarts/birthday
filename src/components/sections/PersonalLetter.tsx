"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { SectionHeading } from "@/components/ui/SectionHeading"

export function PersonalLetter() {
  return (
    <section className="py-24 px-4 w-full relative z-10 flex flex-col items-center">
      <SectionHeading 
        title="A Note for You" 
        subtitle="Some words from the heart."
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl w-full"
      >
        <div className="glass-card rounded-3xl p-8 md:p-14 relative overflow-hidden">
          {/* Subtle decoration */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-sky-blue/10 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-gold/10 blur-3xl rounded-full -translate-x-1/2 translate-y-1/2" />
          
          <div className="relative z-10 font-serif leading-loose space-y-6 text-lg md:text-xl text-slate-200">
            <p>Dear Aeroplane,</p>
            
            <p>
              We&apos;ve shared countless moments together—some planned, many completely unexpected.
            </p>
            
            <p>
              Thank you for always being there, for the laughs, the support, and for making ordinary days memorable.
            </p>
            
            <p>
              No matter where life takes us, those memories will always stay with me. Wishing you happiness, success, and an incredible year ahead.
            </p>
            
            <p className="pt-6 font-bold text-sky-blue">
              Happy Birthday, my friend.
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
