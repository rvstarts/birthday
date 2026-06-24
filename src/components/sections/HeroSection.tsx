"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Plane } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Animated clouds backdrop (parallax layer) */}
      <motion.div 
        className="absolute inset-0 z-0 opacity-20 pointer-events-none"
        animate={{
          backgroundPosition: ["0px 0px", "1000px 500px"],
        }}
        transition={{
          duration: 100,
          repeat: Infinity,
          ease: "linear"
        }}
        style={{
          backgroundImage: 'radial-gradient(circle at 50% 50%, #ffffff 2px, transparent 2px)',
          backgroundSize: '100px 100px'
        }}
      />

      <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-8 relative"
        >
          <motion.div
            animate={{ 
              y: [0, -15, 0],
              rotate: [0, 2, -2, 0]
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <Plane className="w-24 h-24 md:w-32 md:h-32 text-sky-blue drop-shadow-[0_0_15px_rgba(56,189,248,0.5)]" />
          </motion.div>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-br from-white via-slate-200 to-sky-blue/80 drop-shadow-sm"
        >
          Happy Birthday <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-blue to-gold">Aeroplane</span> ✈️
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-xl md:text-2xl text-slate-300 max-w-2xl font-light"
        >
          Every journey becomes better when you&apos;re on board.
        </motion.p>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-sm text-slate-400 tracking-widest uppercase">Scroll to board</span>
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="w-[2px] h-12 bg-gradient-to-b from-sky-blue to-transparent"
        />
      </motion.div>
    </section>
  )
}
