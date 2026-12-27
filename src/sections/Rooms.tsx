import { useState } from 'react'
import Photo from '@/components/Photo'
import { rooms } from '@/content'
import { rupees } from '@/lib/format'
import { cn } from '@/lib/utils'

/** Phones: full photos, one under another. Desktop: three panels, and the one you point at opens up. */
export default function Rooms({ onBook }: { onBook: (room: number) => void }) {
  const [open, setOpen] = useState(0)
  return (
    <section id="rooms" className="bg-night pt-20 text-rain lg:pt-28">
      <div className="wrap flex flex-wrap items-end justify-between gap-x-12 gap-y-5 pb-10 lg:pb-14">
        <h2 className="title">Pick your room</h2>
        <p className="max-w-[36ch] text-xl text-rain/80">Breakfast, parking and the farm walk are included. Lunch and dinner are ₹250 per person each.</p>
      </div>
      <div className="flex flex-col gap-1 lg:h-[min(82svh,52rem)] lg:flex-row">
        {rooms.map((room, i) => (
          <article key={room.name} onMouseEnter={() => setOpen(i)} onFocus={() => setOpen(i)} onClick={() => setOpen(i)}
            className={cn('relative h-[80svh] max-h-[44rem] min-w-0 overflow-hidden transition-[flex-grow] duration-700 ease-[cubic-bezier(.22,1,.36,1)] lg:h-auto lg:max-h-none lg:basis-0', open === i ? 'lg:grow-[2.6]' : 'lg:grow')}>
            <Photo name={room.image} alt={room.alt} sizes="(min-width: 1024px) 60vw, 100vw" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-linear-to-t from-night/95 via-night/20 via-55% to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-10 lg:p-8">
              <h3 className="text-5xl lg:text-[clamp(2.6rem,3.6vw,4rem)]">{room.name}</h3>
              <p className="mt-2 text-xl"><strong className="font-semibold text-ripe">{rupees(room.price)}</strong> a night, sleeps {room.sleeps}</p>
              {/* Rows animate from 0 to full height on desktop */}
              <div className={cn('grid transition-[grid-template-rows,opacity] duration-500', open === i ? 'lg:grid-rows-[1fr]' : 'lg:grid-rows-[0fr] lg:opacity-0')}>
                <div className="overflow-hidden lg:w-[30rem] lg:max-w-[45vw]">
                  <p className="mt-3 max-w-[38ch] text-lg text-rain/85">{room.text}</p>
                  <button type="button" onClick={() => onBook(i)} className="btn mt-5 mb-1">Book the {room.name}</button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
