import { MapPin } from 'lucide-react'
import Photo from '@/components/Photo'
import { brand, nearby } from '@/content'

export default function Around() {
  return (
    <section id="around" className="py-20 lg:py-32">
      <div className="wrap">
        <h2 className="title max-w-[14ch]">Close to the river, far from the traffic</h2>
      </div>
      {/* Sideways strip on small screens, four across on desktop */}
      <ul tabIndex={0} aria-label="Places nearby" className="mt-12 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-4 sm:scroll-px-10 sm:px-10 lg:mx-auto lg:grid lg:max-w-[84rem] lg:grid-cols-4 lg:overflow-visible">
        {nearby.map((p) => (
          <li key={p.name} className="w-[76vw] max-w-80 shrink-0 snap-start lg:w-auto lg:max-w-none">
            <Photo name={p.image} alt={p.alt} sizes="(min-width: 1024px) 25vw, 76vw" className="aspect-[3/4] w-full rounded-md object-cover" />
            <p className="mt-4 text-lg font-semibold text-ripe-deep">{p.distance}</p>
            <h3 className="mt-0.5 text-3xl">{p.name}</h3>
            <p className="mt-2 text-muted-foreground">{p.text}</p>
          </li>
        ))}
      </ul>
      <div className="wrap mt-12 flex flex-wrap items-center justify-between gap-6">
        <p className="max-w-[52ch] text-xl">About 2 hours by car from Hubballi. The last kilometre is a mud road that a normal car can manage. We'll send you a live location before you start.</p>
        <a href={brand.maps} target="_blank" rel="noopener" className="inline-flex h-13 items-center gap-2 rounded-md border-2 border-night px-6 font-semibold transition-colors hover:bg-night hover:text-rain">
          <MapPin className="size-5" /> Open in Google Maps
        </a>
      </div>
    </section>
  )
}
