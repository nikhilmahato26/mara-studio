import { motion } from 'framer-motion'
import { Instagram, Heart } from 'lucide-react'
import { fadeUp, stagger, viewport } from '../lib/anim'
import { BUSINESS, IMG } from '../data/site'

export default function InstagramFeed() {
  return (
    <section className="relative overflow-hidden bg-nude/60 py-24 md:py-28">
      <div className="container-lux relative">
        <div className="text-center">
          <span className="section-eyebrow">
            <Instagram size={14} /> @marastudio11
          </span>
          <h2 className="heading-serif mt-2 text-4xl md:text-5xl">
            Follow the <span className="font-vibes text-gradient-rose">Beauty</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl font-poppins text-ink/65">
            Daily nail inspiration, behind-the-scenes moments & fresh designs.
          </p>
        </div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewport}
          className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6"
        >
          {IMG.gallery.slice(0, 6).map((src, i) => (
            <motion.a
              key={i}
              variants={fadeUp}
              href={BUSINESS.instagram}
              target="_blank"
              rel="noreferrer"
              className="group relative aspect-square overflow-hidden rounded-2xl shadow-soft"
            >
              <img
                src={src}
                alt="Instagram post"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 grid place-items-center bg-plum/40 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <Heart className="fill-cream text-cream" size={26} />
              </div>
            </motion.a>
          ))}
        </motion.div>

        <div className="mt-10 text-center">
          <a href={BUSINESS.instagram} target="_blank" rel="noreferrer" className="btn-gold">
            <Instagram size={18} /> Follow on Instagram
          </a>
        </div>
      </div>
    </section>
  )
}
