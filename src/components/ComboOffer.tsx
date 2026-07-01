import { motion } from 'framer-motion'
import { Check, Sparkles, MessageCircle, Crown } from 'lucide-react'
import { scaleIn, viewport } from '../lib/anim'
import { WHATSAPP } from '../data/site'

const includes = ['Nail Extension', 'Nail Art', 'Gel Polish']

export default function ComboOffer() {
  return (
    <section className="relative overflow-hidden py-16 md:py-20">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-nude/40 to-transparent" />
      <div className="container-lux relative">
        <motion.div
          variants={scaleIn}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="relative mx-auto max-w-4xl"
        >
          <div className="absolute -inset-3 rounded-[2.8rem] bg-gold-gradient opacity-30 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2.5rem] gold-border p-1 shadow-luxury-lg">
            <div className="relative overflow-hidden rounded-[2.3rem] glass-rose px-8 py-10 md:px-14 md:py-12">
              <Sparkles className="absolute right-8 top-8 text-gold/60 animate-sparkle" size={28} />
              <Sparkles className="absolute left-10 bottom-10 text-rose/50 animate-sparkle" size={18} style={{ animationDelay: '1s' }} />

              <div className="grid items-center gap-8 md:grid-cols-2">
                <div>
                  <span className="section-eyebrow">
                    <Crown size={14} /> Signature Combo Offer
                  </span>
                  <h3 className="heading-serif mt-2 text-4xl md:text-5xl">
                    The Complete
                    <span className="block font-vibes text-gradient-rose">Glam Package</span>
                  </h3>
                  <ul className="mt-6 space-y-3">
                    {includes.map((item) => (
                      <li key={item} className="flex items-center gap-3">
                        <span className="grid h-6 w-6 place-items-center rounded-full bg-gold-gradient text-white">
                          <Check size={14} />
                        </span>
                        <span className="font-poppins font-medium text-ink/80">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="text-center md:text-right">
                  <p className="font-poppins text-sm uppercase tracking-widest text-rose">
                    All-inclusive at just
                  </p>
                  <div className="mt-1 flex items-baseline justify-center gap-2 md:justify-end">
                    <span className="font-cormorant text-7xl font-bold text-gradient-rose md:text-8xl">
                      ₹1999
                    </span>
                  </div>
                  <p className="mt-1 font-poppins text-sm text-ink/55 line-through">
                    Worth ₹3500+
                  </p>
                  <a
                    href={WHATSAPP.combo}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-plum mt-6 w-full justify-center md:w-auto"
                  >
                    <MessageCircle size={16} /> Book Now on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
