import { motion } from 'framer-motion'
import { Droplet, Layers, Palette, Wrench, ArrowRight } from 'lucide-react'
import { fadeUp, stagger, viewport } from '../lib/anim'
import SectionHeading from './SectionHeading'
import { WHATSAPP } from '../data/site'

const menus = [
  {
    icon: Droplet,
    title: 'Basic Gel Polish',
    items: [
      ['Basic Gel Polish', '₹499 – ₹999'],
      ['French Gel Polish', '₹799 – ₹1199'],
      ['Ombre Gel Polish', '₹999 – ₹1300'],
      ['Chrome / Cat Eye', '₹999 – ₹1700'],
    ],
  },
  {
    icon: Layers,
    title: 'Nail Extensions',
    featured: true,
    items: [
      ['Gel Extension', '₹1899 – ₹2399'],
      ['Acrylic Extension', '₹1799 – ₹2199'],
      ['Poly Gel Extension', '₹1999 – ₹2500'],
      ['Overlay', '₹1499 – ₹1800'],
      ['Refills', '₹1599 – ₹2000'],
    ],
  },
  {
    icon: Palette,
    title: 'Nail Art',
    items: [
      ['Basic Nail Art', '₹50+ / finger'],
      ['Glitter Dust', '₹50+ / finger'],
      ['3D Nail Art', '₹100+ / finger'],
      ['Swarovski Stones', '₹150+ / finger'],
      ['Bridal Full Set', '₹2000 – ₹3500'],
    ],
  },
  {
    icon: Wrench,
    title: 'Removal & Maintenance',
    items: [
      ['Gel Removal', '₹299 – ₹500'],
      ['Extension Removal', '₹799 – ₹1150'],
      ['Single Nail Repair', '₹150 – ₹400'],
    ],
  },
]

export default function PriceMenu() {
  return (
    <section id="pricing" className="relative overflow-hidden bg-nude/60 py-24 md:py-28">
      <div className="pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-full bg-rose-soft/25 blur-[120px]" />
      <div className="container-lux relative">
        <SectionHeading
          eyebrow="Price List"
          title="Treatment"
          script="Menu"
          subtitle="Transparent, all-inclusive pricing for every luxury service at MaRa Studio11."
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="mt-14 grid gap-6 md:grid-cols-2"
        >
          {menus.map((m) => (
            <motion.div
              key={m.title}
              variants={fadeUp}
              className={`group relative overflow-hidden rounded-3xl p-7 shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-luxury ${
                m.featured ? 'gold-border' : 'glass'
              }`}
            >
              {m.featured && (
                <span className="absolute right-5 top-5 rounded-full bg-gold-gradient px-3 py-1 font-inter text-[10px] font-semibold uppercase tracking-widest text-white shadow-glow">
                  Most Loved
                </span>
              )}
              <div className="mb-5 flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-rose-gradient text-white shadow-glow">
                  <m.icon size={22} />
                </div>
                <h3 className="font-cormorant text-2xl font-bold text-plum">{m.title}</h3>
              </div>
              <ul className="divide-y divide-rose/15">
                {m.items.map(([name, price]) => (
                  <li key={name} className="flex items-center justify-between gap-4 py-3">
                    <span className="font-poppins text-sm text-ink/75">{name}</span>
                    <span className="whitespace-nowrap font-inter text-sm font-semibold text-gradient-rose">
                      {price}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-12 text-center">
          <p className="font-poppins text-sm text-ink/60">
            Prices vary by nail length, design complexity & products chosen.
          </p>
          <a href={WHATSAPP.book} target="_blank" rel="noreferrer" className="btn-plum mt-5">
            Get a Custom Quote <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  )
}
