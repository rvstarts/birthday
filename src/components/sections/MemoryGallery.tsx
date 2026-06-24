/* eslint-disable @next/next/no-img-element */
"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { MessageSquare, Smile, Heart, Trophy, Zap, Camera, Map, Plane } from "lucide-react"

export function MemoryGallery() {
  return (
    <section className="py-24 px-4 w-full relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center mb-16">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold mb-4"
        >
          <span className="text-sky-blue">Beyond</span> The Journey
        </motion.h2>
        <motion.div 
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex items-center gap-4 text-slate-500 mb-6"
        >
          <span className="w-12 h-px bg-slate-700"></span>
          <Plane className="w-4 h-4" />
          <span className="w-12 h-px bg-slate-700"></span>
        </motion.div>
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-slate-300 text-lg max-w-2xl"
        >
          More than just moments – the vibes, laughs, and everything in between.
        </motion.p>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1: Late Night Talks */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="relative col-span-1 rounded-2xl overflow-hidden min-h-[300px] border border-white/5 bg-slate-900 group"
        >
          <img src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?q=80&w=800&auto=format&fit=crop" alt="City Skyline" className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-700" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
          <div className="relative z-10 p-8 h-full flex flex-col justify-start">
            <h3 className="text-xl font-bold text-white flex items-center gap-2 mb-3">
              Late Night Talks <MessageSquare className="w-5 h-5 text-sky-blue" />
            </h3>
            <p className="text-slate-300 text-sm max-w-[80%]">
              The conversations that had no end and meant everything.
            </p>
          </div>
        </motion.div>

        {/* Card 2: Inside Jokes */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
          className="relative col-span-1 rounded-2xl overflow-hidden min-h-[300px] border border-white/5 bg-slate-900/50 group p-8 flex flex-col"
        >
          <div className="relative z-10 mb-8">
            <h3 className="text-xl font-bold text-white flex items-center gap-2 mb-3">
              Inside Jokes <Smile className="w-5 h-5 text-sky-blue" />
            </h3>
            <p className="text-slate-300 text-sm">
              A universe of jokes only we understand.
            </p>
          </div>
          <div className="relative flex-1 w-full flex flex-col items-center justify-center">
            <motion.div animate={{ y: [0, -5, 0] }} transition={{ duration: 3, repeat: Infinity }} className="bg-blue-600 text-white px-4 py-2 rounded-2xl rounded-br-none text-sm self-end mb-2 mr-4 shadow-[0_0_15px_rgba(37,99,235,0.4)]">Remember that time? 🤣</motion.div>
            <motion.div animate={{ y: [0, 5, 0] }} transition={{ duration: 4, repeat: Infinity }} className="bg-white text-black px-4 py-2 rounded-2xl rounded-bl-none text-sm self-start ml-4 mb-2 shadow-lg font-medium">Classic us! 😎</motion.div>
            <motion.div animate={{ y: [0, -3, 0] }} transition={{ duration: 2.5, repeat: Infinity }} className="bg-slate-800 text-white border border-slate-700 px-4 py-2 rounded-2xl rounded-tl-none text-sm self-end mr-8 shadow-lg text-right">Never again<br/><span className="text-slate-400 text-xs">(or maybe again 🤫)</span></motion.div>
          </div>
        </motion.div>

        {/* Card 3: Support System */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
          className="relative col-span-1 rounded-2xl overflow-hidden min-h-[300px] border border-white/5 bg-slate-900 group"
        >
          <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800&auto=format&fit=crop" alt="Support" className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-700" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
          <div className="relative z-10 p-8 h-full flex flex-col justify-start">
            <h3 className="text-xl font-bold text-white flex items-center gap-2 mb-3">
              Support System <Heart className="w-5 h-5 text-sky-blue" />
            </h3>
            <p className="text-slate-300 text-sm max-w-[80%]">
              Through every high and low, we&apos;ve always had each other&apos;s back.
            </p>
          </div>
        </motion.div>

        {/* Card 4: Milestones Celebrated */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}
          className="relative col-span-1 rounded-2xl overflow-hidden min-h-[300px] border border-white/5 bg-slate-900 group"
        >
          <img src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=800&auto=format&fit=crop" alt="Fireworks" className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-700" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent" />
          <div className="relative z-10 p-8 h-full flex flex-col justify-center max-w-[80%]">
            <h3 className="text-xl font-bold text-white flex items-center gap-2 mb-3">
              Milestones Celebrated <Trophy className="w-5 h-5 text-sky-blue" />
            </h3>
            <p className="text-slate-300 text-sm">
              Every win, big or small, was a reason to celebrate.
            </p>
          </div>
        </motion.div>

        {/* Card 5: Fighting */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 }}
          className="relative col-span-1 rounded-2xl overflow-hidden min-h-[300px] border border-white/5 bg-slate-900 group p-8 flex flex-row items-center"
        >
          <img src="https://images.unsplash.com/photo-1520120244458-941f3eec5377?q=80&w=800&auto=format&fit=crop" alt="Sunset silhouettes" className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:scale-105 transition-transform duration-700" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-transparent" />
          <div className="relative z-10 w-[60%]">
            <h3 className="text-xl font-bold text-white flex items-center gap-2 mb-3">
              <Zap className="w-5 h-5 text-sky-blue" /> Fighting
            </h3>
            <p className="text-slate-300 text-sm">
              The silly arguments, heated debates, and the 5 minute gussa - and then back to normal.
            </p>
          </div>
          <div className="w-[40%] flex items-center justify-center relative z-10">
            <motion.div animate={{ opacity: [0.6, 1, 0.6] }} transition={{ duration: 1.5, repeat: Infinity }} className="text-5xl text-red-400 drop-shadow-[0_0_15px_rgba(248,113,113,0.8)] font-black italic select-none">?!</motion.div>
          </div>
        </motion.div>

        {/* Card 6: Memories Forever */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.5 }}
          className="relative col-span-1 rounded-2xl overflow-hidden min-h-[300px] border border-white/5 bg-slate-900/50 group p-8 flex flex-col"
        >
          <div className="relative z-10 mb-6">
            <h3 className="text-xl font-bold text-white flex items-center gap-2 mb-3">
              <Camera className="w-5 h-5 text-sky-blue" /> Memories Forever
            </h3>
            <p className="text-slate-300 text-sm">
              Some moments fade, but ours are here to stay.
            </p>
          </div>
          <div className="relative flex-1 w-full flex justify-center items-end pb-4">
            <motion.div whileHover={{ scale: 1.1, rotate: 0, zIndex: 30 }} className="absolute -rotate-12 w-24 h-28 bg-white p-2 pb-6 shadow-xl rounded-sm z-10 -ml-16 cursor-pointer transition-transform"><div className="w-full h-full bg-slate-200" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1522881113591-b54f8b136c0c?w=200&q=80)', backgroundSize: 'cover' }}></div></motion.div>
            <motion.div whileHover={{ scale: 1.1, rotate: 0, zIndex: 30 }} className="absolute rotate-6 w-24 h-28 bg-white p-2 pb-6 shadow-[0_10px_20px_rgba(0,0,0,0.5)] rounded-sm z-20 cursor-pointer transition-transform"><div className="w-full h-full bg-slate-200" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1517849845537-4d257902454a?w=200&q=80)', backgroundSize: 'cover' }}></div></motion.div>
            <motion.div whileHover={{ scale: 1.1, rotate: 0, zIndex: 30 }} className="absolute rotate-[12deg] w-24 h-28 bg-white p-2 pb-6 shadow-xl rounded-sm z-10 ml-16 cursor-pointer transition-transform"><div className="w-full h-full bg-slate-200" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=200&q=80)', backgroundSize: 'cover' }}></div></motion.div>
          </div>
        </motion.div>

        {/* Card 7: The Journey Continues */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.6 }}
          className="relative col-span-1 md:col-span-3 rounded-2xl overflow-hidden min-h-[200px] border border-white/5 bg-slate-900 group flex flex-col justify-center p-8"
        >
          {/* Subtle world map background effect */}
          <div className="absolute inset-0 opacity-[0.03] bg-[url('https://images.unsplash.com/photo-1589519160732-57fc498494f8?q=80&w=1200&auto=format&fit=crop')] bg-cover bg-center mix-blend-screen" />
          <div className="absolute inset-0 bg-gradient-to-r from-sky-blue/10 via-transparent to-transparent opacity-20" />
          
          <div className="relative z-10 max-w-xl">
            <h3 className="text-xl font-bold text-white flex items-center gap-3 mb-4">
              <span className="p-2 border border-sky-blue/30 rounded-lg bg-slate-950/50"><Map className="w-5 h-5 text-sky-blue" /></span> 
              The Journey Continues
            </h3>
            <p className="text-slate-300 text-sm mb-2">
              Every memory is a stamp in our passport of friendship.
            </p>
            <p className="text-slate-300 text-sm">
              Here&apos;s to many more destinations together!
            </p>
          </div>

          {/* Animated Flight Path */}
          <div className="absolute inset-x-0 bottom-0 h-full w-full pointer-events-none flex items-center justify-end overflow-hidden opacity-60">
             <div className="relative w-2/3 h-full flex items-center pt-10">
               <svg className="w-full h-[150px]" preserveAspectRatio="none" viewBox="0 0 100 100">
                  <path d="M 0,80 Q 25,20 50,60 T 100,20" fill="transparent" stroke="#38bdf8" strokeWidth="1" strokeDasharray="3,3" />
                  
                  {/* Waypoint markers */}
                  <circle cx="20" cy="55" r="2" fill="#38bdf8" />
                  <circle cx="45" cy="55" r="2" fill="#38bdf8" />
                  <circle cx="75" cy="40" r="2" fill="#38bdf8" />
               </svg>
               <motion.div 
                 animate={{ 
                   x: ["0%", "100%"],
                   y: [60, 20, 60, 20],
                   rotate: [-20, -10, -20, -10]
                 }}
                 transition={{ 
                   duration: 8, 
                   repeat: Infinity,
                   ease: "linear" 
                 }}
                 className="absolute left-0 top-0 text-sky-blue drop-shadow-[0_0_10px_rgba(56,189,248,0.8)]"
                 style={{ offsetPath: "path('M 0,80 Q 25,20 50,60 T 100,20')" }}
               >
                 <Plane className="w-6 h-6 fill-sky-blue" />
               </motion.div>
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
