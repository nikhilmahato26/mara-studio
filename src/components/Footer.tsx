import { Phone, Mail, MapPin, Instagram, MessageCircle, Heart } from 'lucide-react'
import Logo from './Logo'
import { BUSINESS, WHATSAPP } from '../data/site'

const quick = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Price List', href: '#pricing' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
]

const svc = ['Nail Extensions', 'Gel Polish', 'Bridal Nail Art', '3D & Swarovski', '₹1999 Combo']

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-cream pt-16">
      {/* rose gold divider */}
      <div className="container-lux">
        <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-gold to-transparent" />
      </div>

      <div className="container-lux py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs font-poppins text-sm leading-relaxed text-ink/65">
              A luxury boutique nail studio in Chennai — where every nail is treated like a
              masterpiece.
            </p>
            <a href={BUSINESS.instagram} target="_blank" rel="noreferrer" className="mt-5 inline-flex h-11 w-11 items-center justify-center rounded-full bg-gold-gradient text-white shadow-glow transition-transform hover:scale-110">
              <Instagram size={18} />
            </a>
          </div>

          <div>
            <h4 className="font-cormorant text-lg font-semibold text-plum">Quick Links</h4>
            <ul className="mt-4 space-y-2.5">
              {quick.map((q) => (
                <li key={q.href}>
                  <a href={q.href} className="font-poppins text-sm text-ink/65 transition-colors hover:text-rose">
                    {q.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-cormorant text-lg font-semibold text-plum">Services</h4>
            <ul className="mt-4 space-y-2.5">
              {svc.map((s) => (
                <li key={s}>
                  <a href="#services" className="font-poppins text-sm text-ink/65 transition-colors hover:text-rose">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-cormorant text-lg font-semibold text-plum">Get in Touch</h4>
            <ul className="mt-4 space-y-3">
              <li>
                <a href={`tel:${BUSINESS.phone}`} className="flex items-center gap-2.5 font-poppins text-sm text-ink/65 hover:text-rose">
                  <Phone size={15} className="text-rose" /> {BUSINESS.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${BUSINESS.email}`} className="flex items-center gap-2.5 font-poppins text-sm text-ink/65 hover:text-rose">
                  <Mail size={15} className="text-rose" /> {BUSINESS.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5 font-poppins text-sm text-ink/65">
                <MapPin size={15} className="mt-0.5 shrink-0 text-rose" />
                <span>
                  {BUSINESS.address.line1}, {BUSINESS.address.line2}, {BUSINESS.address.line3}
                </span>
              </li>
            </ul>
            <a href={WHATSAPP.book} target="_blank" rel="noreferrer" className="btn-plum mt-5 !py-2.5 text-xs">
              <MessageCircle size={15} /> Book Appointment
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-rose/15">
        <div className="container-lux flex flex-col items-center justify-between gap-2 py-6 text-center md:flex-row">
          <p className="font-poppins text-xs text-ink/55">
            © {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5 font-poppins text-xs text-ink/55">
            Crafted with <Heart size={12} className="fill-rose text-rose" /> for beautiful nails
          </p>
        </div>
      </div>
    </footer>
  )
}
