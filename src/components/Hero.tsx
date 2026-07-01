import { motion } from 'framer-motion'
import { Phone, MessageCircle, MapPin, Instagram, Sparkles, ArrowRight, Star } from 'lucide-react'
import { fadeUp, stagger } from '../lib/anim'
import { BUSINESS, WHATSAPP, IMG } from '../data/site'

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      {/* Ambient glows */}
      <div className="pointer-events-none absolute inset-0 bg-cream-glow" />
      <div className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-rose-soft/40 blur-[110px]" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-80 w-80 rounded-full bg-gold-light/40 blur-[120px]" />

      {/* floating sparkles */}
      <Sparkles className="pointer-events-none absolute left-[12%] top-28 text-gold/50 animate-sparkle" size={22} />
      <Sparkles className="pointer-events-none absolute right-[18%] top-44 text-rose/50 animate-sparkle" size={16} style={{ animationDelay: '1.2s' }} />

      <div className="container-lux relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          {/* Left copy */}
          <motion.div variants={stagger} initial="hidden" animate="show">
            <motion.span variants={fadeUp} className="section-eyebrow">
              <Sparkles size={14} /> Luxury Nail Studio · Chennai
            </motion.span>

            <motion.h1
              variants={fadeUp}
              className="heading-serif text-5xl md:text-6xl lg:text-7xl"
            >
              Luxury Nail Art
              <span className="mt-1 block font-vibes text-6xl font-normal text-gradient-rose md:text-7xl lg:text-8xl">
                Crafted Just
              </span>
              <span className="block">For You</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-xl font-poppins text-base leading-relaxed text-ink/70 md:text-lg"
            >
              From elegant gel polish to premium nail extensions and artistic nail
              designs, {BUSINESS.name} transforms your nails into timeless beauty.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center gap-4">
              <a href={WHATSAPP.book} target="_blank" rel="noreferrer" className="btn-plum">
                Book Appointment <ArrowRight size={16} />
              </a>
              <a href="#services" className="btn-outline">
                View Services
              </a>
            </motion.div>

            <motion.div variants={fadeUp} className="mt-9 flex items-center gap-5">
              <div className="flex -space-x-3">
                {IMG.gallery.slice(0, 4).map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt=""
                    className="h-11 w-11 rounded-full border-2 border-cream object-cover"
                    loading="lazy"
                  />
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 text-gold">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={15} className="fill-gold" />
                  ))}
                </div>
                <p className="mt-1 font-poppins text-xs text-ink/60">
                  Loved by 500+ happy clients
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right visual + floating card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative mx-auto max-w-md">
              <div className="absolute -inset-4 rounded-[3rem] bg-rose-gradient opacity-20 blur-2xl" />
              <div className="gold-border relative overflow-hidden rounded-[2.5rem] shadow-luxury-lg">
                <img
                  src={IMG.heroMain}
                  alt="Luxury nail art at MaRa Studio11"
                  className="h-[30rem] w-full object-cover md:h-[34rem]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-plum/25 via-transparent to-transparent" />
              </div>

              {/* floating rating chip */}
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -left-4 top-10 hidden rounded-2xl glass px-4 py-3 shadow-luxury md:block"
              >
                <p className="font-cormorant text-2xl font-bold text-plum">100+</p>
                <p className="font-poppins text-[11px] text-ink/60">Nail Art Styles</p>
              </motion.div>
            </div>

            {/* Floating booking card */}
            <motion.div
              animate={{ y: [0, 14, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="relative z-10 mx-auto -mt-10 max-w-sm rounded-3xl glass-rose p-5 shadow-luxury-lg md:absolute md:-bottom-8 md:-right-6 md:mt-0 md:max-w-[15rem]"
            >
              <p className="mb-3 font-cormorant text-lg font-semibold text-plum">
                Reach us instantly
              </p>
              <div className="grid grid-cols-4 gap-2 md:grid-cols-2">
                <ContactIcon href={`tel:${BUSINESS.phone}`} icon={<Phone size={16} />} label="Call" />
                <ContactIcon href={WHATSAPP.general} icon={<MessageCircle size={16} />} label="WhatsApp" external />
                <ContactIcon href={BUSINESS.maps} icon={<MapPin size={16} />} label="Location" external />
                <ContactIcon href={BUSINESS.instagram} icon={<Instagram size={16} />} label="Insta" external />
              </div>
              <a href={WHATSAPP.book} target="_blank" rel="noreferrer" className="btn-gold mt-3 w-full !py-2.5 text-xs">
                Book Appointment
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function ContactIcon({
  href,
  icon,
  label,
  external,
}: {
  href: string
  icon: React.ReactNode
  label: string
  external?: boolean
}) {
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
      className="flex flex-col items-center gap-1.5 rounded-2xl bg-white/60 py-2.5 text-plum transition-all duration-300 hover:bg-white hover:shadow-soft"
    >
      {icon}
      <span className="font-poppins text-[10px] font-medium text-ink/70">{label}</span>
    </a>
  )
}
