"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Mic, Play, Pause, Square, RotateCcw } from "lucide-react"
import { SectionHeading } from "@/components/ui/SectionHeading"
import { GlassCard } from "@/components/ui/GlassCard"

export function VoiceMessageSection() {
  const [isPlaying, setIsPlaying] = React.useState(false)
  const [isRecording, setIsRecording] = React.useState(false)
  // Default to a saved file so the birthday friend can listen immediately
  const [audioUrl, setAudioUrl] = React.useState<string | null>("/voice-message.mp3")
  const [isNewRecording, setIsNewRecording] = React.useState(false)
  
  const audioRef = React.useRef<HTMLAudioElement | null>(null)
  const mediaRecorderRef = React.useRef<MediaRecorder | null>(null)
  const chunksRef = React.useRef<Blob[]>([])

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const mediaRecorder = new MediaRecorder(stream)
      mediaRecorderRef.current = mediaRecorder
      chunksRef.current = []

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data)
      }

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(chunksRef.current, { type: 'audio/mp3' })
        const url = URL.createObjectURL(audioBlob)
        setAudioUrl(url)
        setIsNewRecording(true)
        // Stop all tracks to release microphone
        stream.getTracks().forEach(track => track.stop())
      }

      mediaRecorder.start()
      setIsRecording(true)
    } catch (err) {
      console.error("Error accessing microphone:", err)
      alert("Could not access microphone. Please ensure you have granted permission.")
    }
  }

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop()
      setIsRecording(false)
    }
  }

  const togglePlay = () => {
    // If it's the default state, use Text-to-Speech!
    if (audioUrl === "/voice-message.mp3") {
      if (isPlaying) {
        window.speechSynthesis.cancel()
        setIsPlaying(false)
      } else {
        const utterance = new SpeechSynthesisUtterance("Happy birthday aeroplane")
        utterance.rate = 0.9 // slightly slower for better emotion
        utterance.pitch = 1.1 // slightly higher pitch
        utterance.onend = () => setIsPlaying(false)
        
        // Try to find a good English voice
        const voices = window.speechSynthesis.getVoices()
        const femaleVoice = voices.find(v => v.name.includes('Female') || v.name.includes('Samantha') || v.name.includes('Google UK English Female'))
        if (femaleVoice) {
          utterance.voice = femaleVoice
        }

        window.speechSynthesis.speak(utterance)
        setIsPlaying(true)
      }
      return
    }

    // Play recorded audio if available
    if (!audioRef.current) return
    if (isPlaying) {
      audioRef.current.pause()
    } else {
      audioRef.current.play()
    }
    setIsPlaying(!isPlaying)
  }

  const resetRecording = () => {
    window.speechSynthesis.cancel()
    setAudioUrl(null)
    setIsPlaying(false)
    setIsRecording(false)
    setIsNewRecording(false)
  }

  const downloadRecording = () => {
    if (audioUrl && isNewRecording) {
      const a = document.createElement("a")
      a.href = audioUrl
      a.download = "voice-message.mp3"
      a.click()
    }
  }

  const handleEnded = () => setIsPlaying(false)

  return (
    <section className="py-24 px-4 w-full relative z-10 flex flex-col items-center">
      <SectionHeading 
        title="A Special Message" 
        subtitle="🎙️ Leave a Personal Voice Note"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-md w-full"
      >
        <GlassCard className="flex flex-col items-center p-10 text-center relative overflow-hidden">
          
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-sky-blue to-navy flex items-center justify-center mb-8 shadow-[0_0_30px_rgba(56,189,248,0.3)] relative">
            <Mic className="w-8 h-8 text-white z-10" />
            {(isPlaying || isRecording) && (
              <motion.div 
                className={`absolute inset-0 border-2 rounded-full ${isRecording ? 'border-red-500' : 'border-sky-blue'}`}
                animate={{ scale: [1, 1.5], opacity: [1, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
            )}
          </div>

          <AnimatePresence mode="wait">
            {!audioUrl ? (
              <motion.div key="record-ui" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center w-full">
                <h3 className="text-xl font-bold text-white mb-2">Record Your Wish</h3>
                <p className="text-slate-400 mb-8 text-sm">
                  {isRecording ? "Recording in progress..." : "Tap below to record a heartfelt message."}
                </p>

                {!isRecording ? (
                  <button 
                    onClick={startRecording}
                    className="flex items-center gap-3 bg-red-500 text-white px-8 py-3 rounded-full font-bold hover:bg-red-600 transition-colors shadow-[0_0_20px_rgba(239,68,68,0.4)]"
                  >
                    <Mic className="w-5 h-5" /> Start Recording
                  </button>
                ) : (
                  <button 
                    onClick={stopRecording}
                    className="flex items-center gap-3 bg-white text-red-500 px-8 py-3 rounded-full font-bold hover:bg-slate-100 transition-colors animate-pulse"
                  >
                    <Square className="w-5 h-5 fill-red-500" /> Stop Recording
                  </button>
                )}
              </motion.div>
            ) : (
              <motion.div key="play-ui" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col items-center w-full">
                <audio ref={audioRef} src={audioUrl} onEnded={handleEnded} />
                
                <h3 className="text-xl font-bold text-white mb-2">
                  {isNewRecording ? "New Voice Note Saved!" : "A Message For You"}
                </h3>
                <p className="text-slate-400 mb-8 text-sm">
                  {isNewRecording ? "You can download it or record again." : "Press play to listen to this special voice note."}
                </p>

                <div className="flex gap-4">
                  <button 
                    onClick={togglePlay}
                    className="flex items-center gap-2 bg-white text-navy px-6 py-3 rounded-full font-bold hover:bg-sky-blue transition-colors group"
                  >
                    {isPlaying ? <><Pause className="w-5 h-5" /> Pause</> : <><Play className="w-5 h-5 group-hover:translate-x-1 transition-transform" /> Play</>}
                  </button>
                  
                  {isNewRecording && (
                    <button 
                      onClick={downloadRecording}
                      className="flex items-center justify-center bg-sky-blue text-navy px-6 py-3 rounded-full font-bold hover:bg-white transition-colors"
                      title="Download to save for Vercel"
                    >
                      Download
                    </button>
                  )}

                  <button 
                    onClick={resetRecording}
                    className="flex items-center justify-center bg-slate-800 text-slate-300 p-3 rounded-full hover:bg-slate-700 transition-colors"
                    title={isNewRecording ? "Record Again" : "Record Your Own Reply"}
                  >
                    <RotateCcw className="w-5 h-5" />
                  </button>
                </div>
                
                {/* Simple visualizer */}
                <div className="flex items-center gap-1 mt-8 h-8">
                  {[12, 24, 16, 8, 30, 20, 14, 28, 10, 22, 18, 26, 8, 32, 12, 20, 16, 24, 14, 28].map((h, i) => (
                    <motion.div
                      key={i}
                      className="w-1 bg-sky-blue rounded-full"
                      initial={{ height: 4 }}
                      animate={{ height: isPlaying ? [4, h, 4] : 4 }}
                      transition={{ duration: 0.5, repeat: isPlaying ? Infinity : 0, delay: i * 0.05 }}
                    />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </GlassCard>
      </motion.div>
    </section>
  )
}
