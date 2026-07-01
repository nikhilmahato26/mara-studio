import { motion } from 'framer-motion'
import {
  BadgeCheck,
  Sparkles,
  ShieldCheck,
  Palette,
  Layers,
  Sofa,
  Gem,
  Star,
} from 'lucide-react'
import { fadeUp, stagger, viewport } from '../lib/anim'
import SectionHeading from './SectionHeading'

const reasons = [
  { icon: BadgeCheck, title: 'Certified Nail Artist', desc: 'Trained & certified expertise in every set.' },
  { icon: Gem, title: 'Premium Imported Products', desc: 'High-quality, skin-safe branded supplies.' },
  { icon: ShieldCheck, title: 'Hygienic Equipment', desc: 'Sanitised, sterile tools for every client.' },
  { icon: Palette, title: 'Personalized Designs', desc: 'Art tailored to your style & occasion.' },
  { icon: Layers, title: '100+ Nail Art Styles', desc: 'An endless catalogue of curated designs.' },
  { icon: Sofa, title: 'Comfortable Studio', desc: 'A calm, cosy & pampering ambience.' },
  { icon: Sparkles, title: 'Affordable Luxury', desc: 'Premium experience at honest pricing.' },
  { icon: Star, title: 'Beautiful Finish Guaranteed', desc: 'Flawless, long-lasting results every time.' },
]

export default function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-nude/60 py-24 md:py-28">
      <div className="pointer-events-none absolute left-0 bottom-0 h-72 w-72 rounded-full bg-gold-light/30 blur-[120px]" />
      <div className="container-lux relative">
        <SectionHeading
          eyebrow="Why MaRa"
          title="Why Choose"
          script="Us"
          subtitle="A boutique experience built on skill, hygiene and heartfelt attention to detail."
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {reasons.map((r) => (
            <motion.div
              key={r.title}
              variants={fadeUp}
              className="group rounded-3xl glass p-6 shadow-soft transition-all duration-500 hover:-translate-y-2 hover:shadow-luxury"
            >
              <div className="mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-gold-gradient text-white shadow-glow transition-transform duration-500 group-hover:scale-110">
                <r.icon size={24} />
              </div>
              <h3 className="font-cormorant text-xl font-semibold text-plum">{r.title}</h3>
              <p className="mt-2 font-poppins text-sm leading-relaxed text-ink/65">{r.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
