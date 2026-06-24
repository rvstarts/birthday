"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Gift, Sparkles } from "lucide-react"
import confetti from "canvas-confetti"
import { SectionHeading } from "@/components/ui/SectionHeading"

export function InteractiveGift() {
  const [isOpen, setIsOpen] = React.useState(false)

  const handleOpen = () => {
    if (isOpen) return
    setIsOpen(true)

    // Fire confetti from the center of the gift
    const duration = 3000
    const end = Date.now() + duration

    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.8 },
        colors: ['#38BDF8', '#F59E0B', '#ffffff']
      })
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.8 },
        colors: ['#38BDF8', '#F59E0B', '#ffffff']
      })

      if (Date.now() < end) {
        requestAnimationFrame(frame)
      }
    }
    frame()
  }

  return (
    <section className="py-24 px-4 w-full relative z-10 flex flex-col items-center">
      <SectionHeading 
        title="A Special Surprise" 
        subtitle="🎁 Open Your Birthday Gift"
      />

      <div className="max-w-3xl w-full flex flex-col items-center min-h-[400px] justify-center relative">
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.div
              key="closed-gift"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0, rotate: 180 }}
              transition={{ duration: 0.5 }}
              onClick={handleOpen}
              className="cursor-pointer group relative"
            >
              {/* Glowing aura */}
              <div className="absolute inset-0 bg-gold/20 blur-3xl rounded-full scale-150 group-hover:bg-gold/40 transition-colors duration-500" />
              
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                className="relative z-10 bg-gradient-to-br from-gold to-amber-600 w-48 h-48 rounded-2xl flex items-center justify-center shadow-[0_0_50px_rgba(245,158,11,0.5)] border-2 border-white/20"
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-4 h-full bg-red-500/80" />
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="h-4 w-full bg-red-500/80" />
                </div>
                <Gift className="w-16 h-16 text-white drop-shadow-md z-10" />
              </motion.div>
              
              <div className="mt-8 text-center text-sky-blue font-semibold tracking-widest uppercase flex items-center gap-2 justify-center opacity-80 group-hover:opacity-100 transition-opacity">
                Click to Open <Sparkles className="w-4 h-4" />
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="opened-gift"
              initial={{ scale: 0, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ type: "spring", bounce: 0.5, duration: 0.8 }}
              className="w-full"
            >
              <div className="glass-card rounded-3xl p-10 text-center relative overflow-hidden border border-gold/30 shadow-[0_0_40px_rgba(245,158,11,0.2)]">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold to-transparent" />
                
                <Sparkles className="w-12 h-12 text-gold mx-auto mb-6" />
                
                <h3 className="text-3xl font-bold text-white mb-6 font-serif">
                  A Ticket to Everywhere
                </h3>
                
                <p className="text-xl text-slate-300 leading-relaxed max-w-lg mx-auto">
                  The greatest gift isn&apos;t something you hold, it&apos;s the journey ahead. Here&apos;s to a year filled with first-class moments, turbulence-free days, and arriving at every destination you dream of.
                </p>
                
                <div className="mt-8 inline-block px-6 py-2 bg-white/5 border border-white/10 rounded-full text-sky-blue font-mono text-sm tracking-widest">
                  GIFT VOUCHER UNLOCKED
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
