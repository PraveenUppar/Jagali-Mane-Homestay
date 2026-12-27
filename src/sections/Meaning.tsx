import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import Photo from '@/components/Photo'

/** What the name means, with the Kannada word sliding across the photo as you scroll. */
export default function Meaning() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const x = useTransform(scrollYProgress, [0, 1], ['12%', '-12%'])
  return (
    <section ref={ref} className="overflow-hidden py-20 lg:py-36">
      <div className="wrap grid items-end gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
        <div className="relative">
          <Photo name="porch-coffee" sizes="(min-width: 1024px) 55vw, 100vw" alt="Steel tumbler of filter coffee on the red porch floor" className="aspect-[4/5] w-full rounded-md object-cover sm:aspect-[5/4]" />
          <motion.p lang="kn" aria-hidden="true" style={{ x }} className="absolute -bottom-[0.32em] left-[4%] text-[clamp(7rem,17vw,16rem)] sm:-bottom-[0.72em] leading-none font-bold whitespace-nowrap text-ripe">
            ಜಗಲಿ
          </motion.p>
        </div>
        <div className="pt-12 sm:pt-28 lg:pt-0">
          <h2 className="text-[clamp(2.4rem,4vw,3.6rem)]">Jagali is the raised porch of an old Malnad house</h2>
          <p className="mt-5 max-w-[42ch] text-xl text-muted-foreground">Everyone ends up there. Guests drink coffee on it, children play on it, and in the monsoon nobody wants to leave it. Ours faces the valley, so we named the house after it.</p>
        </div>
      </div>
    </section>
  )
}
