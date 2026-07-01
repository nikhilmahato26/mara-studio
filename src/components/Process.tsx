import { motion } from 'framer-motion'
import { Palette, CalendarDays, MessageCircle, MapPin, Sparkles } from 'lucide-react'
import { fadeUp, stagger, viewport } from '../lib/anim'
import SectionHeading from './SectionHeading'

const steps = [
  { icon: Palette, title: 'Choose Service', desc: 'Pick your extensions, art or combo.' },
  { icon: CalendarDays, title: 'Select Date', desc: 'Tell us your preferred day & time.' },
  { icon: MessageCircle, title: 'Confirm on WhatsApp', desc: 'We lock in your slot instantly.' },
  { icon: MapPin, title: 'Visit Studio', desc: 'Relax in our cosy Koyambedu studio.' },
  { icon: Sparkles, title: 'Enjoy Beautiful Nails', desc: 'Leave glowing & confident.' },
]

export default function Process() {
  return (
    <section className="relative overflow-hidden py-24 md:py-28">
      <div className="pointer-events-none absolute right-0 top-10 h-72 w-72 rounded-full bg-rose-soft/25 blur-[120px]" />
      <div className="container-lux relative">
        <SectionHeading
          eyebrow="How It Works"
          title="Your Appointment"
          script="Journey"
          subtitle="Booking your luxury nail experience takes only a few effortless steps."
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="relative mt-16 grid gap-6 md:grid-cols-5"
        >
          {/* connecting line */}
          <div className="pointer-events-none absolute left-0 right-0 top-8 hidden h-[2px] bg-gradient-to-r from-transparent via-rose/40 to-transparent md:block" />

          {steps.map((s, i) => (
            <motion.div key={s.title} variants={fadeUp} className="relative text-center">
              <div className="relative mx-auto grid h-16 w-16 place-items-center rounded-full bg-gold-gradient text-white shadow-glow">
                <s.icon size={26} />
                <span className="absolute -right-1 -top-1 grid h-6 w-6 place-items-center rounded-full bg-plum font-inter text-[11px] font-bold text-cream">
                  {i + 1}
                </span>
              </div>
              <h3 className="mt-4 font-cormorant text-xl font-semibold text-plum">{s.title}</h3>
              <p className="mt-1.5 font-poppins text-sm text-ink/60">{s.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
