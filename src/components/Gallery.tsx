import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { viewport } from '../lib/anim'
import SectionHeading from './SectionHeading'
import { IMG } from '../data/site'

const categories = [
  'All',
  'Gel Polish',
  'French Tips',
  'Bridal Nails',
  'Chrome Nails',
  'Cat Eye',
  'Ombre',
  'Minimal',
  '3D Art',
  'Swarovski',
  'Before / After',
]

// map each image to a category (cyclically for demo content)
const items = IMG.gallery.map((src, i) => ({
  src,
  category: categories[(i % (categories.length - 1)) + 1],
}))

export default function Gallery() {
  const [active, setActive] = useState('All')
  const filtered = active === 'All' ? items : items.filter((i) => i.category === active)

  return (
    <section id="gallery" className="relative overflow-hidden py-24 md:py-28">
      <div className="pointer-events-none absolute left-0 top-20 h-72 w-72 rounded-full bg-gold-light/25 blur-[120px]" />
      <div className="container-lux relative">
        <SectionHeading
          eyebrow="Gallery"
          title="Nail Art"
          script="Gallery"
          subtitle="A curated look book of our finest work — glossy, elegant and timeless."
        />

        {/* filters */}
        <div className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-2.5">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`rounded-full px-4 py-2 font-inter text-xs font-semibold transition-all duration-300 ${
                active === c
                  ? 'bg-plum text-cream shadow-luxury'
                  : 'border border-rose/30 bg-white/60 text-plum hover:bg-white'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* masonry */}
        <motion.div
          layout
          className="mt-10 columns-2 gap-4 md:columns-3 lg:columns-4 [&>*]:mb-4"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item, i) => (
              <motion.figure
                key={item.src + active}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={viewport}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.05 }}
                className="group relative break-inside-avoid overflow-hidden rounded-3xl shadow-soft"
              >
                <img
                  src={item.src}
                  alt={`${item.category} nail design`}
                  loading="lazy"
                  className={`w-full object-cover transition-transform duration-700 group-hover:scale-110 ${
                    i % 3 === 0 ? 'h-72' : 'h-56'
                  }`}
                />
                <figcaption className="absolute inset-x-3 bottom-3 translate-y-4 rounded-2xl glass px-4 py-2.5 opacity-0 shadow-luxury transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <span className="font-cormorant text-lg font-semibold text-plum">
                    {item.category}
                  </span>
                </figcaption>
              </motion.figure>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
