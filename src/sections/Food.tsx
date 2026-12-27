import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import Photo from '@/components/Photo'
import { meals } from '@/content'

export default function Food() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 0.6, 1], [1.18, 1, 1])
  return (
    <section id="food" ref={ref} className="grid bg-forest text-rain lg:grid-cols-2">
      <div className="aspect-square overflow-hidden lg:aspect-auto lg:min-h-[52rem]">
        <motion.div style={{ scale }} className="h-full">
          <Photo name="food-leaf" sizes="(min-width: 1024px) 50vw, 100vw" alt="Malnad lunch served on a banana leaf, seen from above" className="h-full w-full object-cover" />
        </motion.div>
      </div>
      <div className="flex flex-col justify-center px-5 py-16 sm:px-10 lg:px-16 lg:py-24">
        <h2 className="title">Whatever the farm gives that week</h2>
        <p className="mt-6 max-w-[44ch] text-xl text-rain/85">We cook Malnad home food, mostly vegetarian, in our own kitchen. Tell us if you want it less spicy.</p>
        <dl className="mt-10">
          {meals.map((m) => (
            <div key={m.time} className="grid gap-x-6 border-t border-rain/25 py-4 sm:grid-cols-[8rem_1fr]">
              <dt className="text-xl font-semibold text-ripe">{m.time}</dt>
              <dd className="text-xl">{m.food}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
