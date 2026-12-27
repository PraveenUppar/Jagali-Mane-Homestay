import { useState, type FormEvent } from 'react'
import { brand, rooms } from '@/content'
import { addDays, isoDate, nightsBetween, prettyDate, rupees } from '@/lib/format'
import { Button } from '@/components/ui/button'
import Photo from '@/components/Photo'

type Props = { room: number; onRoom: (room: number) => void }

export default function Booking({ room, onRoom }: Props) {
  const [today] = useState(() => isoDate(new Date()))
  const [arrive, setArrive] = useState(() => addDays(today, 7))
  const [leave, setLeave] = useState(() => addDays(today, 9))
  const [guests, setGuests] = useState(2)
  const [name, setName] = useState('')
  const [tried, setTried] = useState(false)

  const { name: roomName, price, sleeps } = rooms[room]
  const count = Math.min(guests, sleeps)
  const problem = !arrive || !leave ? 'Choose both dates.'
    : arrive < today ? 'The arriving date has already passed.'
    : leave <= arrive ? 'The leaving date must be after the arriving date.' : ''
  const nights = problem ? 0 : nightsBetween(arrive, leave)
  const nightsLabel = `${nights} night${nights === 1 ? '' : 's'}`
  const message = problem ? '' : [
    `Hello, I would like to book at ${brand.place}.`, '',
    `Room: ${roomName}`, `Arriving: ${prettyDate(arrive)}`, `Leaving: ${prettyDate(leave)}`,
    `Guests: ${count}`, `Total: ${rupees(price * nights)} for ${nightsLabel}`,
    ...(name.trim() ? [`Name: ${name.trim()}`] : []), '', 'Is it available?',
  ].join('\n')

  function changeArrive(value: string) {
    setArrive(value)
    if (value && leave <= value) setLeave(addDays(value, 1))
  }

  function send(e: FormEvent) {
    e.preventDefault()
    setTried(true)
    if (!problem) window.open(`https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(message)}`, '_blank', 'noopener')
  }

  return (
    <section id="book" className="relative overflow-hidden bg-night py-20 text-rain lg:py-32">
      <Photo name="porch-night" tall alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-night/65" />
      <div className="wrap relative">
        <h2 className="title">Book with the family</h2>
        <p className="mt-4 max-w-[44ch] text-xl">Choose your dates and send us the message on WhatsApp. You pay nothing now. We reply to confirm the room.</p>
        <div className="mt-10 grid overflow-hidden rounded-md bg-card text-card-foreground lg:grid-cols-[1.3fr_1fr]">
          <form onSubmit={send} noValidate className="grid content-start gap-5 p-5 font-semibold sm:grid-cols-2 sm:p-10">
            <label>Arriving<input type="date" className="field" value={arrive} min={today} onChange={(e) => changeArrive(e.target.value)} /></label>
            <label>Leaving<input type="date" className="field" value={leave} min={addDays(arrive || today, 1)} onChange={(e) => setLeave(e.target.value)} /></label>
            <label>Room
              <select className="field" value={room} onChange={(e) => onRoom(Number(e.target.value))}>
                {rooms.map((r, i) => <option key={r.name} value={i}>{r.name} ({r.sleeps} people)</option>)}
              </select>
            </label>
            <label>Guests
              <select className="field" value={count} onChange={(e) => setGuests(Number(e.target.value))}>
                {Array.from({ length: sleeps }, (_, i) => <option key={i}>{i + 1}</option>)}
              </select>
            </label>
            <label className="sm:col-span-2">Your name<input className="field" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} /></label>
            {tried && problem && <p role="alert" className="text-destructive sm:col-span-2">{problem}</p>}
            <Button type="submit" className="btn h-14 text-lg sm:col-span-2">Send on WhatsApp</Button>
          </form>
          <div className="flex flex-col bg-muted p-5 sm:p-10">
            <p className="font-semibold">Your message</p>
            <p className="mt-2 flex-1 text-lg break-words whitespace-pre-line text-muted-foreground">
              {message || 'Choose your dates to see the message and price.'}
            </p>
            {!problem && (
              <p className="mt-8 flex items-end justify-between gap-4 border-t border-input pt-5">
                <span className="text-xl">{nightsLabel}</span>
                <span className="narrow text-6xl tabular-nums">{rupees(price * nights)}</span>
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
