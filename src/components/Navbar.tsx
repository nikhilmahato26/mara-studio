import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, CalendarHeart } from 'lucide-react'
import Logo from './Logo'
import { WHATSAPP } from '../data/site'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Price List', href: '#pricing' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'py-2' : 'py-4'
      }`}
    >
      <div className="container-lux">
        <nav
          className={`flex items-center justify-between rounded-full px-4 py-2.5 transition-all duration-500 md:px-6 ${
            scrolled ? 'glass-rose shadow-luxury' : 'bg-white/20 backdrop-blur-sm'
          }`}
        >
          <a href="#home" aria-label="MaRa Studio11 home">
            <Logo />
          </a>

          <ul className="hidden items-center gap-7 lg:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="relative font-inter text-sm font-medium text-ink/80 transition-colors hover:text-plum after:absolute after:-bottom-1.5 after:left-0 after:h-[2px] after:w-0 after:bg-gold-gradient after:transition-all after:duration-300 hover:after:w-full"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <a href={WHATSAPP.book} target="_blank" rel="noreferrer" className="hidden btn-plum lg:inline-flex">
            <CalendarHeart size={16} />
            Book Appointment
          </a>

          <button
            onClick={() => setOpen((v) => !v)}
            className="grid h-11 w-11 place-items-center rounded-full glass-rose text-plum lg:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="container-lux mt-3 lg:hidden"
          >
            <div className="glass-rose rounded-3xl p-6 shadow-luxury">
              <ul className="flex flex-col gap-1">
                {links.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className="block rounded-2xl px-4 py-3 font-poppins text-ink/80 transition-colors hover:bg-white/60 hover:text-plum"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
              <a
                href={WHATSAPP.book}
                target="_blank"
                rel="noreferrer"
                onClick={() => setOpen(false)}
                className="btn-plum mt-4 w-full"
              >
                <CalendarHeart size={16} />
                Book Appointment
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
