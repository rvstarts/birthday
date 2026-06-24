import { HeroSection } from "@/components/sections/HeroSection"
import { CountdownSection } from "@/components/sections/CountdownSection"
import { BoardingPassSection } from "@/components/sections/BoardingPassSection"
import { JourneyTimeline } from "@/components/sections/JourneyTimeline"
import { FeaturesSection } from "@/components/sections/FeaturesSection"
import { MemoryGallery } from "@/components/sections/MemoryGallery"
import { VoiceMessageSection } from "@/components/sections/VoiceMessageSection"
import { PersonalLetter } from "@/components/sections/PersonalLetter"
import { InteractiveGift } from "@/components/sections/InteractiveGift"
import { WishesWall } from "@/components/sections/WishesWall"
import { FinalCelebration } from "@/components/sections/FinalCelebration"

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between w-full">
      <HeroSection />
      <CountdownSection />
      <BoardingPassSection />
      <JourneyTimeline />
      <FeaturesSection />
      <MemoryGallery />
      <VoiceMessageSection />
      <PersonalLetter />
      <InteractiveGift />
      <WishesWall />
      <FinalCelebration />
    </main>
  )
}
