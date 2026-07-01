import { motion } from 'framer-motion'
import { Heart, Sparkles, Gem } from 'lucide-react'
import { fadeUp, scaleIn, viewport } from '../lib/anim'
import { BUSINESS, IMG } from '../data/site'

const paras = [
  `At ${BUSINESS.name}, every nail is treated like a masterpiece. Our studio specializes in luxury nail extensions, customized nail art, gel polish, and premium nail care using high-quality products and modern techniques.`,
  `Whether you're preparing for your wedding, an event, or simply treating yourself, we ensure every design reflects your personality and style.`,
  `Our mission is to create elegant nails that boost confidence while maintaining healthy natural nails.`,
]

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden py-24 md:py-28">
      <div className="pointer-events-none absolute right-0 top-20 h-72 w-72 rounded-full bg-rose-soft/25 blur-[120px]" />
      <div className="container-lux relative">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          {/* Owner image */}
          <motion.div
            variants={scaleIn}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            className="relative mx-auto"
          >
            <div className="relative h-80 w-80 md:h-[26rem] md:w-[26rem]">
              <div className="absolute inset-0 animate-float-slow rounded-full bg-gold-gradient opacity-30 blur-2xl" />
              <div className="absolute inset-0 rounded-full bg-gold-gradient p-[6px] shadow-luxury-lg">
                <img
                  src={IMG.owner}
                  alt="MaRa — Founder & Lead Nail Artist"
                  className="h-full w-full rounded-full border-4 border-cream object-cover"
                />
              </div>
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full glass px-5 py-2.5 shadow-luxury"
              >
                <span className="font-vibes text-xl text-plum">Nail by MaRa</span>
              </motion.div>
              <Sparkles className="absolute -right-2 top-6 text-gold animate-sparkle" size={26} />
            </div>
          </motion.div>

          {/* Story */}
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={viewport}>
            <span className="section-eyebrow">
              <Heart size={14} /> Our Story
            </span>
            <h2 className="heading-serif mt-2 text-4xl md:text-5xl">
              Where every nail becomes a
              <span className="font-vibes text-gradient-rose"> masterpiece</span>
            </h2>
            <div className="mt-6 space-y-4">
              {paras.map((p, i) => (
                <p key={i} className="font-poppins leading-relaxed text-ink/70">
                  {p}
                </p>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4">
              {[
                { icon: <Gem size={20} />, num: '5+', label: 'Years Crafting' },
                { icon: <Heart size={20} />, num: '500+', label: 'Happy Clients' },
                { icon: <Sparkles size={20} />, num: '100+', label: 'Nail Designs' },
              ].map((s) => (
                <div key={s.label} className="rounded-2xl gold-border p-4 text-center shadow-soft">
                  <div className="mx-auto mb-2 grid h-10 w-10 place-items-center rounded-full bg-rose/10 text-rose">
                    {s.icon}
                  </div>
                  <p className="font-cormorant text-2xl font-bold text-plum">{s.num}</p>
                  <p className="font-poppins text-[11px] text-ink/60">{s.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
