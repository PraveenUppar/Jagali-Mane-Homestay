import { useEffect, useState } from 'react'
import { brand, nav } from '@/content'
import { cn } from '@/lib/utils'

export default function Header() {
  const [overPhoto, setOverPhoto] = useState(true)
  useEffect(() => {
    const hero = document.getElementById('top')
    if (!hero) return
    const io = new IntersectionObserver(([e]) => setOverPhoto(e.isIntersecting), { rootMargin: '-64px 0px 0px 0px' })
    io.observe(hero)
    return () => io.disconnect()
  }, [])

  return (
    <>
      <p className="relative z-20 h-14 bg-night px-5 pt-2.5 text-center text-base leading-tight text-rain sm:h-9 sm:pt-2">
        Sample website. {brand.name} is not a real homestay.{' '}
        <a className="font-semibold whitespace-nowrap text-ripe underline underline-offset-4" href="#contact">Want one like this?</a>
      </p>
      <header className={cn('sticky top-0 z-30 -mb-30 h-16 sm:-mb-25 transition-colors duration-500', overPhoto ? 'text-rain' : 'bg-background text-night')}>
        <div className="wrap flex h-full items-center justify-between">
          <a href="#top" lang="kn" aria-label={`${brand.name}, back to top`} className="text-2xl font-semibold">{brand.kannada}</a>
          <nav aria-label="Main" className="hidden items-center gap-9 font-medium md:flex">
            {nav.map((n) => <a key={n.href} href={n.href} className="py-2 underline-offset-8 hover:underline">{n.label}</a>)}
            <a href="#book" className="btn h-11 px-5 text-base">Book a stay</a>
          </nav>
        </div>
      </header>
    </>
  )
}
