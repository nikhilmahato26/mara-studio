import { motion } from 'framer-motion'
import { Layers, Fingerprint, Gem, Sparkles, ArrowRight } from 'lucide-react'
import { fadeUp, stagger, viewport } from '../lib/anim'
import SectionHeading from './SectionHeading'
import { WHATSAPP, IMG } from '../data/site'

const extensions = [
  {
    icon: Layers,
    title: 'Soft Gel Extensions',
    desc: 'Flexible, lightweight extensions for a natural, effortless feel.',
  },
  {
    icon: Fingerprint,
    title: 'Poly Gel Extensions',
    desc: 'Natural appearance with superior strength & durability.',
  },
  {
    icon: Gem,
    title: 'Acrylic Extensions',
    desc: 'Long-lasting premium extensions with a flawless finish.',
  },
]

const nailArt = [
  'Basic Nail Art',
  'Animal Designs',
  'French Designs',
  'Cat Eye Designs',
  'Glitter Nails',
  '3D Nail Art',
  'Swarovski Nail Art',
  'Bridal Nail Art',
  'Minimal Nail Art',
  'Chrome Nails',
  'Ombre Nails',
  'Custom Nail Designs',
]

export default function Services() {
  return (
    <section id="services" className="relative overflow-hidden py-24 md:py-28">
      <div className="pointer-events-none absolute right-0 top-10 h-72 w-72 rounded-full bg-rose-soft/25 blur-[120px]" />
      <div className="container-lux relative">
        <SectionHeading
          eyebrow="Our Services"
          title="Signature Nail"
          script="Services"
          subtitle="Premium extensions and artistry, crafted with imported products and modern techniques."
        />

        {/* Extensions */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="mt-14 grid gap-6 md:grid-cols-3"
        >
          {extensions.map((s, i) => (
            <motion.div
              key={s.title}
              variants={fadeUp}
              className="group relative overflow-hidden rounded-3xl gold-border p-7 shadow-soft transition-all duration-500 hover:-translate-y-2 hover:shadow-luxury"
            >
              <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-rose/5 transition-transform duration-500 group-hover:scale-150" />
              <div className="relative">
                <div className="mb-5 grid h-16 w-16 place-items-center rounded-2xl bg-rose-gradient text-white shadow-glow">
                  <s.icon size={28} />
                </div>
                <span className="font-inter text-xs font-semibold uppercase tracking-widest text-rose">
                  0{i + 1} · Extensions
                </span>
                <h3 className="mt-1 font-cormorant text-2xl font-bold text-plum">{s.title}</h3>
                <p className="mt-2 font-poppins text-sm leading-relaxed text-ink/65">{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Nail Art showcase */}
        <div className="mt-16 grid items-center gap-10 rounded-[2.5rem] bg-nude/70 p-8 shadow-soft md:grid-cols-2 md:p-12">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={viewport}>
            <span className="section-eyebrow">
              <Sparkles size={14} /> Nail Art
            </span>
            <h3 className="heading-serif mt-2 text-3xl md:text-4xl">
              100+ Premium <span className="font-vibes text-gradient-rose">Designs</span>
            </h3>
            <p className="mt-3 font-poppins text-ink/65">
              From delicate minimal accents to dazzling Swarovski bridal sets — every style
              is custom-crafted to reflect your personality.
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {nailArt.map((n) => (
                <span
                  key={n}
                  className="rounded-full border border-rose/30 bg-white/70 px-4 py-1.5 font-poppins text-xs font-medium text-plum transition-all hover:bg-white hover:shadow-soft"
                >
                  {n}
                </span>
              ))}
            </div>
            <a href={WHATSAPP.book} target="_blank" rel="noreferrer" className="btn-plum mt-7">
              Book Your Design <ArrowRight size={16} />
            </a>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            className="grid grid-cols-2 gap-4"
          >
            {IMG.gallery.slice(0, 4).map((src, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className={`overflow-hidden rounded-2xl shadow-soft ${i % 2 ? 'mt-6' : ''}`}
              >
                <img
                  src={src}
                  alt="Nail art design"
                  loading="lazy"
                  className="h-44 w-full object-cover transition-transform duration-700 hover:scale-110"
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
