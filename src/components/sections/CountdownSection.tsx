"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Clock } from "lucide-react"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { GlassCard } from "@/components/ui/GlassCard"

// Set to June 28th, 2026 (Midnight IST - UTC+5:30)
const TARGET_DATE = new Date("2026-06-28T00:00:00+05:30")

export function CountdownSection() {
  const calculateTimeLeft = React.useCallback(() => {
    const difference = TARGET_DATE.getTime() - new Date().getTime()
    
    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, hasDeparted: true }
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
      hasDeparted: false
    }
  }, [])

  const [timeLeft, setTimeLeft] = React.useState(() => calculateTimeLeft())

  React.useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft())
    }, 1000) // Update every second

    return () => clearInterval(timer)
  }, [calculateTimeLeft])

  return (
    <section className="py-24 px-4 w-full relative z-10 flex flex-col items-center">
      <SectionHeading 
        title="Departure Status" 
        subtitle="Tracking the next big milestone."
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl w-full"
        suppressHydrationWarning
      >
        <GlassCard className="text-center p-10" suppressHydrationWarning>
          {!timeLeft.hasDeparted ? (
            <>
              <p className="text-slate-300 uppercase tracking-widest text-sm mb-8 flex items-center justify-center gap-2">
                <Clock className="w-4 h-4 text-sky-blue" />
                Flight BDAY-2026 departs in:
              </p>
              
              <div className="flex justify-center items-center gap-4 md:gap-8">
                <div className="flex flex-col items-center">
                  <span className="text-5xl md:text-7xl font-mono font-bold text-white bg-slate-900/50 px-4 py-2 rounded-xl border border-white/5">
                    {timeLeft.days.toString().padStart(2, '0')}
                  </span>
                  <span className="text-xs text-sky-blue uppercase tracking-widest mt-3">Days</span>
                </div>
                <span className="text-4xl text-slate-600 mb-6">:</span>
                <div className="flex flex-col items-center">
                  <span className="text-5xl md:text-7xl font-mono font-bold text-white bg-slate-900/50 px-4 py-2 rounded-xl border border-white/5">
                    {timeLeft.hours.toString().padStart(2, '0')}
                  </span>
                  <span className="text-xs text-sky-blue uppercase tracking-widest mt-3">Hours</span>
                </div>
                <span className="text-4xl text-slate-600 mb-6">:</span>
                <div className="flex flex-col items-center">
                  <span className="text-5xl md:text-7xl font-mono font-bold text-white bg-slate-900/50 px-4 py-2 rounded-xl border border-white/5">
                    {timeLeft.minutes.toString().padStart(2, '0')}
                  </span>
                  <span className="text-xs text-sky-blue uppercase tracking-widest mt-3">Minutes</span>
                </div>
                <span className="text-4xl text-slate-600 mb-6">:</span>
                <div className="flex flex-col items-center">
                  <span className="text-5xl md:text-7xl font-mono font-bold text-white bg-slate-900/50 px-4 py-2 rounded-xl border border-white/5">
                    {timeLeft.seconds.toString().padStart(2, '0')}
                  </span>
                  <span className="text-xs text-sky-blue uppercase tracking-widest mt-3">Seconds</span>
                </div>
              </div>
            </>
          ) : (
            <div className="py-10">
              <h3 className="text-3xl md:text-4xl font-bold text-sky-blue mb-4">
                Flight BDAY-2026 has officially departed ✈️
              </h3>
              <p className="text-slate-300">Enjoy the journey!</p>
            </div>
          )}
        </GlassCard>
      </motion.div>
    </section>
  )
}
