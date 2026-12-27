import { useEffect, useState } from 'react'
import { rooms } from '@/content'
import { rupees } from '@/lib/format'

/** Price and booking button pinned to the bottom on phones. Hidden over the opening photos and the form. */
export default function MobileBar() {
  const [hidden, setHidden] = useState(true)
  useEffect(() => {
    const seen = new Map<Element, boolean>()
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => seen.set(e.target, e.isIntersecting))
      setHidden([...seen.values()].some(Boolean))
    })
    for (const id of ['top', 'book']) {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    }
    return () => io.disconnect()
  }, [])

  if (hidden) return null
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between border-t bg-card px-5 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] md:hidden">
      <p className="leading-tight font-semibold">From {rupees(rooms[0].price)}<span className="block text-base font-normal text-muted-foreground">a night, with breakfast</span></p>
      <a href="#book" className="btn h-12 px-5">Book a stay</a>
    </div>
  )
}
