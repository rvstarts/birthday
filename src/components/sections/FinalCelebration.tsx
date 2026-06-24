"use client"

import * as React from "react"
import { motion, useAnimation } from "framer-motion"
import confetti from "canvas-confetti"
import { PlaneTakeoff } from "lucide-react"

export function FinalCelebration() {
  const controls = useAnimation()
  const [hasLaunched, setHasLaunched] = React.useState(false)

  const handleTakeoff = React.useCallback(async () => {
    if (hasLaunched) return
    setHasLaunched(true)

    // Trigger plane animation
    await controls.start({
      x: [0, 500, 1500],
      y: [0, -200, -800],
      scale: [1, 1.5, 0.5],
      opacity: [1, 1, 0],
      transition: { duration: 3.5, ease: "easeIn" }
    })

    // Trigger confetti & fireworks
    const duration = 5 * 1000
    const animationEnd = Date.now() + duration
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 }

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min

    const interval: ReturnType<typeof setInterval> = setInterval(function() {
      const timeLeft = animationEnd - Date.now()

      if (timeLeft <= 0) {
        return clearInterval(interval)
      }

      const particleCount = 50 * (timeLeft / duration)
      
      confetti({
        ...defaults, particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        colors: ['#38BDF8', '#F59E0B', '#ffffff', '#0F172A']
      })
      confetti({
        ...defaults, particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        colors: ['#38BDF8', '#F59E0B', '#ffffff', '#0F172A']
      })
    }, 250)
  }, [hasLaunched, controls])

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault()
        handleTakeoff()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleTakeoff])

  return (
    <section className="h-screen w-full relative z-10 flex flex-col items-center justify-center overflow-hidden">
      
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="text-center z-20 px-4"
      >
        <h2 className="text-5xl md:text-7xl font-black mb-8 tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white via-sky-blue to-navy">
          Captain Aeroplane,
        </h2>
        
        <div className="text-lg md:text-2xl text-slate-300 font-light mb-12 space-y-2 leading-relaxed">
          <p>Thank you for every memory,</p>
          <p>every laugh,</p>
          <p>and every adventure.</p>
          <p className="mt-6 text-gold font-medium">The best part of the journey <br className="md:hidden"/> was having you on board.</p>
        </div>

        {!hasLaunched ? (
          <div className="flex flex-col items-center gap-6">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleTakeoff}
              className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 bg-sky-blue text-navy font-bold rounded-full overflow-hidden transition-all hover:shadow-[0_0_40px_rgba(56,189,248,0.6)]"
            >
              <span className="relative z-10 text-lg uppercase tracking-wider">Launch Final Flight</span>
              <PlaneTakeoff className="w-6 h-6 relative z-10 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            </motion.button>
            <p className="text-slate-500 font-mono text-sm tracking-widest animate-pulse">
              [ PRESS SPACE ]
            </p>
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h3 className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-sky-blue to-gold mb-4">
              Happy Birthday ✈️
            </h3>
          </motion.div>
        )}
      </motion.div>

      {/* Animated Takeoff Plane */}
      <motion.div
        animate={controls}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: hasLaunched ? 0 : 1 }}
        className="absolute bottom-10 left-10 md:left-32 z-30"
      >
        <PlaneTakeoff className="w-32 h-32 text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.8)]" />
      </motion.div>

    </section>
  )
}
