import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'
import { fadeUp, stagger, viewport } from '../lib/anim'
import SectionHeading from './SectionHeading'

const faqs = [
  {
    q: 'How long do extensions last?',
    a: 'With proper care, our nail extensions typically last 3–4 weeks. We recommend a refill every 2–3 weeks to keep them looking flawless.',
  },
  {
    q: 'Are the products safe?',
    a: 'Absolutely. We use premium, imported, skin-safe products and follow strict hygiene standards with sanitised tools for every client.',
  },
  {
    q: 'Do you offer bridal appointments?',
    a: 'Yes! Bridal nail extensions and custom bridal art are our speciality. We recommend booking in advance to reserve your date.',
  },
  {
    q: 'Can I customize my nail art?',
    a: 'Of course. Bring a reference or share your idea on WhatsApp and MaRa will craft a fully personalised design just for you.',
  },
  {
    q: 'How often should I refill?',
    a: 'For the best look and nail health, a refill every 2–3 weeks is ideal, depending on your natural nail growth.',
  },
]

export default function FAQ() {
  const [open, setOpen] = useState(0)
  return (
    <section className="relative overflow-hidden bg-nude/60 py-24 md:py-28">
      <div className="container-lux relative">
        <SectionHeading
          eyebrow="FAQ"
          title="Questions &"
          script="Answers"
          subtitle="Everything you need to know before your MaRa Studio11 visit."
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="mx-auto mt-12 max-w-3xl space-y-4"
        >
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <motion.div
                key={f.q}
                variants={fadeUp}
                className={`overflow-hidden rounded-3xl transition-all duration-500 ${
                  isOpen ? 'gold-border shadow-luxury' : 'glass shadow-soft'
                }`}
              >
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-cormorant text-xl font-semibold text-plum">{f.q}</span>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gold-gradient text-white">
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4 }}
                    >
                      <p className="px-6 pb-6 font-poppins leading-relaxed text-ink/70">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
