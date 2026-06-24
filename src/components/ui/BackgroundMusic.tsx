"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { Music, Pause } from "lucide-react"

export function BackgroundMusic() {
  const [isPlaying, setIsPlaying] = React.useState(false)
  const audioRef = React.useRef<HTMLAudioElement | null>(null)

  const togglePlay = () => {
    if (!audioRef.current) return

    if (isPlaying) {
      audioRef.current.pause()
    } else {
      audioRef.current.play().catch(e => console.error("Audio play failed", e))
    }
    setIsPlaying(!isPlaying)
  }

  React.useEffect(() => {
    if (audioRef.current) {
      // Attempt autoplay immediately
      audioRef.current.play().then(() => {
        setIsPlaying(true)
      }).catch(() => {
        // Browser blocked autoplay. Wait for the very first click/tap anywhere on the screen.
        const startAudio = () => {
          if (audioRef.current && audioRef.current.paused) {
            audioRef.current.play().then(() => {
              setIsPlaying(true)
            }).catch(e => console.error(e))
          }
          // Remove listeners once it starts
          document.removeEventListener("click", startAudio)
          document.removeEventListener("touchstart", startAudio)
          document.removeEventListener("keydown", startAudio)
        }

        document.addEventListener("click", startAudio)
        document.addEventListener("touchstart", startAudio)
        document.addEventListener("keydown", startAudio)

        return () => {
          document.removeEventListener("click", startAudio)
          document.removeEventListener("touchstart", startAudio)
          document.removeEventListener("keydown", startAudio)
        }
      })
    }
  }, [])

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Local Happy Birthday Track */}
      {/* Important: You must place the MP3 file inside the 'public' folder and rename it to 'theme.mp3'! */}
      <audio 
        ref={audioRef} 
        src="/theme.mp3" 
        loop 
        preload="auto"
      />
      
      <motion.button
        onClick={togglePlay}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="w-14 h-14 rounded-full bg-navy border border-sky-blue/30 glass flex items-center justify-center text-sky-blue hover:text-white hover:bg-sky-blue/20 transition-all shadow-[0_0_15px_rgba(56,189,248,0.2)] group"
        aria-label="Toggle Background Music"
      >
        {isPlaying ? (
          <Pause className="w-6 h-6" />
        ) : (
          <Music className="w-6 h-6 group-hover:animate-pulse" />
        )}
      </motion.button>
    </div>
  )
}
