import { brand } from '@/content'

export default function Footer() {
  return (
    <footer id="contact" className="overflow-hidden bg-forest pt-20 pb-28 text-rain md:pb-10">
      <div className="wrap">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="title">Want a website like this?</h2>
            <p className="mt-5 max-w-[40ch] text-xl text-rain/85">We'll use your photos, your rooms and your prices.</p>
          </div>
          <ul className="self-end">
            {brand.makers.map((m) => (
              <li key={m.tel} className="border-t border-rain/25">
                <a href={`tel:${m.tel}`} className="flex justify-between gap-4 py-4 text-xl font-semibold hover:text-ripe"><span>{m.name}</span><span className="tabular-nums">{m.phone}</span></a>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-16 max-w-[70ch] text-base text-rain/75">{brand.name} is a made-up homestay. The rooms and prices are examples, and the pictures are made with AI.</p>
      </div>
    </footer>
  )
}
