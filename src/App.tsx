import { useState } from 'react'
import { MotionConfig } from 'motion/react'
import SmoothScroll from '@/components/SmoothScroll'
import { scrollTo } from '@/lib/scroll'
import Header from '@/sections/Header'
import PorchDay from '@/sections/PorchDay'
import Meaning from '@/sections/Meaning'
import Rooms from '@/sections/Rooms'
import Food from '@/sections/Food'
import Around from '@/sections/Around'
import Booking from '@/sections/Booking'
import Faq from '@/sections/Faq'
import Footer from '@/sections/Footer'
import MobileBar from '@/sections/MobileBar'

export default function App() {
  const [room, setRoom] = useState(0)

  function bookRoom(i: number) {
    setRoom(i)
    const form = document.getElementById('book')
    if (form) scrollTo(form)
  }

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll />
      <a href="#rooms" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-card focus:p-3">Skip to rooms</a>
      <Header />
      <main>
        <PorchDay />
        <Meaning />
        <Rooms onBook={bookRoom} />
        <Food />
        <Around />
        <Booking room={room} onRoom={setRoom} />
        <Faq />
      </main>
      <Footer />
      <MobileBar />
    </MotionConfig>
  )
}
