"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Plane, QrCode } from "lucide-react"
import { SectionHeading } from "@/components/ui/SectionHeading"

export function BoardingPassSection() {
  return (
    <section className="py-24 px-4 w-full relative z-10 flex flex-col items-center">
      <SectionHeading 
        title="Your Ticket" 
        subtitle="First class access to another amazing year."
      />
      
      <motion.div
        initial={{ opacity: 0, y: 40, rotateX: 20 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
        className="w-full max-w-4xl mx-auto perspective-1000"
      >
        <div className="flex flex-col md:flex-row glass-card rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(2,6,23,0.5)] border border-sky-blue/20 backdrop-blur-xl">
          
          {/* Main Ticket Area */}
          <div className="flex-1 p-8 md:p-10 border-b md:border-b-0 md:border-r border-slate-700/50 border-dashed relative">
            <div className="absolute top-4 right-4 opacity-10">
              <Plane className="w-48 h-48 -rotate-45" />
            </div>
            
            <div className="flex justify-between items-center mb-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-blue to-navy flex items-center justify-center shadow-inner">
                  <Plane className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold tracking-wider text-slate-200">AERO AIRLINES</span>
              </div>
              <span className="text-sky-blue font-mono font-semibold tracking-widest bg-sky-blue/10 px-3 py-1 rounded-full border border-sky-blue/20">
                FIRST CLASS
              </span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-y-8 gap-x-4">
              <div className="col-span-2">
                <p className="text-xs text-slate-400 uppercase tracking-widest mb-1">Passenger</p>
                <p className="text-2xl font-bold text-white tracking-wide">AEROPLANE</p>
              </div>
              
              <div>
                <p className="text-xs text-slate-400 uppercase tracking-widest mb-1">Flight</p>
                <p className="text-xl font-semibold text-slate-200 font-mono">BDAY-2026</p>
              </div>
              
              <div>
                <p className="text-xs text-slate-400 uppercase tracking-widest mb-1">Date</p>
                <p className="text-xl font-semibold text-slate-200">TODAY</p>
              </div>

              <div>
                <p className="text-xs text-slate-400 uppercase tracking-widest mb-1">From</p>
                <p className="text-3xl font-bold text-white">PAST</p>
              </div>

              <div className="flex items-center justify-center col-span-2 md:col-span-1">
                <Plane className="w-8 h-8 text-sky-blue rotate-90" />
              </div>

              <div className="md:col-span-2">
                <p className="text-xs text-slate-400 uppercase tracking-widest mb-1">Destination</p>
                <p className="text-3xl font-bold text-gold">GREATNESS</p>
              </div>
            </div>
          </div>

          {/* Ticket Stub */}
          <div className="w-full md:w-64 p-8 flex flex-row md:flex-col items-center md:justify-center justify-between bg-gradient-to-br from-slate-900/50 to-slate-800/50 gap-6">
            <div className="text-center md:text-left space-y-4 w-full">
              <div>
                <p className="text-xs text-slate-400 uppercase tracking-widest">Gate</p>
                <p className="text-2xl font-bold text-white font-mono">#1</p>
              </div>
              <div>
                <p className="text-xs text-slate-400 uppercase tracking-widest">Boarding Time</p>
                <p className="text-xl font-semibold text-white">NOW</p>
              </div>
            </div>
            <div className="bg-white/10 p-4 rounded-xl border border-white/5">
              <QrCode className="w-20 h-20 text-sky-blue" />
            </div>
          </div>
          
        </div>
      </motion.div>
    </section>
  )
}
