import { useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from 'motion/react'
import Photo from '@/components/Photo'
import { day } from '@/content'
import { scrollTo } from '@/lib/scroll'
import { cn } from '@/lib/utils'

const last = day.length - 1
/** Each view holds still, then hands over to the next one halfway between the two. */
const handover = (i: number) => [(i - 0.7) / last, (i - 0.3) / last]
const clockStops = [0, ...day.slice(1).flatMap((_, i) => handover(i + 1)), 1]
const clockTimes = [day[0].minutes, ...day.slice(1).flatMap((d, i) => [day[i].minutes, d.minutes]), day[last].minutes]

function clock(minutes: number) {
  const m = Math.round(minutes / 5) * 5
  const h = Math.floor(m / 60)
  return `${h % 12 || 12}:${String(m % 60).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`
}

function View({ index, progress }: { index: number; progress: MotionValue<number> }) {
  // 0 and 1 are spelled out: the browser runs this natively and would otherwise fade back at the ends.
  const opacity = useTransform(progress, [0, ...(index ? handover(index) : [0, 0]), 1], [0, 0, 1, 1])
  return (
    <motion.div className="absolute inset-0" style={index ? { opacity } : undefined}>
      <Photo name={day[index].image} tall eager alt={index ? '' : 'View of misty hills and areca palms from the porch'} className="h-full w-full object-cover" />
    </motion.div>
  )
}

/** The opening: one porch, seen from 6 am to 8 pm as you scroll. */
export default function PorchDay() {
  const section = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })
  const [active, setActive] = useState(0)
  useMotionValueEvent(scrollYProgress, 'change', (p) => setActive(Math.round(p * last)))
  const time = useTransform(useTransform(scrollYProgress, clockStops, clockTimes), clock)

  function goTo(i: number) {
    const el = section.current
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY
    scrollTo(top + (i / last) * (el.offsetHeight - window.innerHeight))
  }

  return (
    <section id="top" ref={section} className="relative h-[420svh] bg-night text-rain">
      <div className="sticky top-0 h-svh overflow-hidden">
        {day.map((d, i) => <View key={d.image} index={i} progress={scrollYProgress} />)}
        {/* Shade only where the text sits, so the photo keeps its light */}
        <div className="absolute inset-x-0 bottom-0 h-3/4 bg-linear-to-t from-night/90 via-night/45 via-45% to-transparent" />
        <div className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-night/65 to-transparent" />

        <div className="wrap absolute inset-x-0 bottom-0 pb-7 sm:pb-10">
          <div className="grid items-end">
            {day.map((d, i) => {
              const Heading = i ? 'h2' : 'h1'
              return (
                <div key={d.image} inert={i !== active}
                  className={cn('col-start-1 row-start-1 transition duration-500', i === active ? 'opacity-100 delay-150' : 'opacity-0', i < active && '-translate-y-5', i > active && 'translate-y-5')}>
                  <Heading className={i ? 'text-[clamp(3.2rem,9vw,8rem)]' : 'text-[clamp(4.6rem,15vw,14rem)] leading-[0.8]'}>{d.title}</Heading>
                  <p className="mt-4 max-w-[34ch] text-xl leading-snug sm:text-2xl">{d.text}</p>
                  {i === 0 && <a href="#book" className="btn mt-6">Check dates and price</a>}
                </div>
              )
            })}
          </div>

          <div className="mt-8 flex items-end justify-between gap-6 border-t border-rain/40 pt-4">
            <motion.p aria-hidden="true" className="narrow w-[4.4em] shrink-0 text-3xl tabular-nums sm:text-6xl">{time}</motion.p>
            <div role="group" aria-label="Jump to a time of day" className="flex">
              {day.map((d, i) => (
                <button key={d.image} type="button" onClick={() => goTo(i)} aria-current={i === active ? 'step' : undefined}
                  className="h-11 cursor-pointer px-1.5 text-base font-medium whitespace-nowrap text-rain/70 transition-colors last:pr-0 hover:text-rain aria-[current]:font-semibold aria-[current]:text-ripe sm:px-4 sm:text-lg">
                  {d.short}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
