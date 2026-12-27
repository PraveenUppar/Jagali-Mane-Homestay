import { Accordion } from '@base-ui/react/accordion'
import { Plus } from 'lucide-react'
import { faqs } from '@/content'

export default function Faq() {
  return (
    <section className="wrap grid gap-10 py-20 lg:grid-cols-[1fr_1.4fr] lg:gap-20 lg:py-32">
      <h2 className="title">Before you come</h2>
      <Accordion.Root defaultValue={[faqs[0].q]}>
        {faqs.map((f) => (
          <Accordion.Item key={f.q} value={f.q} className="border-b border-input">
            <Accordion.Header className="font-sans leading-normal tracking-normal [font-stretch:100%]">
              <Accordion.Trigger className="group flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left text-xl font-semibold">
                {f.q}<Plus className="size-6 shrink-0 text-ripe-deep transition-transform group-data-[panel-open]:rotate-45" />
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Panel className="h-(--accordion-panel-height) overflow-hidden transition-[height] duration-300 data-[ending-style]:h-0 data-[starting-style]:h-0">
              <p className="max-w-[56ch] pb-6 text-xl text-muted-foreground">{f.a}</p>
            </Accordion.Panel>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </section>
  )
}
