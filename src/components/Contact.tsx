import { useForm } from 'react-hook-form'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, MessageCircle, Instagram, Send } from 'lucide-react'
import { fadeUp, viewport } from '../lib/anim'
import SectionHeading from './SectionHeading'
import { BUSINESS, waLink } from '../data/site'

type FormData = {
  name: string
  phone: string
  service: string
  message: string
}

const services = [
  'Nail Extensions',
  'Gel Polish',
  'Nail Art',
  'Bridal Nails',
  '₹1999 Combo Offer',
  'Other',
]

export default function Contact() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>()

  const onSubmit = (data: FormData) => {
    const msg = `Hello ${BUSINESS.name}! 💅%0A%0AName: ${data.name}%0APhone: ${data.phone}%0AService: ${data.service}%0AMessage: ${data.message}`
    window.open(waLink(decodeURIComponent(msg)), '_blank')
  }

  return (
    <section id="contact" className="relative overflow-hidden py-24 md:py-28">
      <div className="pointer-events-none absolute left-0 top-10 h-72 w-72 rounded-full bg-gold-light/25 blur-[120px]" />
      <div className="container-lux relative">
        <SectionHeading
          eyebrow="Contact"
          title="Book Your"
          script="Visit"
          subtitle="Reach out on WhatsApp or drop by our Koyambedu studio — we can't wait to pamper you."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {/* Info + map */}
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={viewport} className="space-y-5">
            <div className="rounded-3xl glass-rose p-7 shadow-soft">
              <h3 className="font-cormorant text-2xl font-bold text-plum">{BUSINESS.name}</h3>
              <p className="mt-1 font-vibes text-xl text-rose">{BUSINESS.tagline}</p>

              <div className="mt-6 space-y-4">
                <InfoRow icon={<Phone size={18} />} label="Phone" value={BUSINESS.phoneDisplay} href={`tel:${BUSINESS.phone}`} />
                <InfoRow icon={<Mail size={18} />} label="Email" value={BUSINESS.email} href={`mailto:${BUSINESS.email}`} />
                <InfoRow
                  icon={<MapPin size={18} />}
                  label="Studio Address"
                  value={`${BUSINESS.address.line1}, ${BUSINESS.address.line2}, ${BUSINESS.address.line3}`}
                  href={BUSINESS.maps}
                />
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a href={waLink('Hello MaRa Studio11! I would like to book an appointment.')} target="_blank" rel="noreferrer" className="btn-plum flex-1 !px-5 text-xs">
                  <MessageCircle size={16} /> WhatsApp
                </a>
                <a href={`tel:${BUSINESS.phone}`} className="btn-outline flex-1 !px-5 text-xs">
                  <Phone size={16} /> Call
                </a>
                <a href={BUSINESS.instagram} target="_blank" rel="noreferrer" className="btn-gold flex-1 !px-5 text-xs">
                  <Instagram size={16} /> Instagram
                </a>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl gold-border shadow-soft">
              <iframe
                title="MaRa Studio11 location"
                src="https://www.google.com/maps?q=MaRa+Studio11,13.0664638,80.188746&output=embed"
                width="100%"
                height="260"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>

          {/* Form */}
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={viewport}>
            <form onSubmit={handleSubmit(onSubmit)} className="rounded-3xl gold-border p-7 shadow-luxury md:p-9">
              <h3 className="font-cormorant text-2xl font-bold text-plum">Request an Appointment</h3>
              <p className="mt-1 font-poppins text-sm text-ink/60">
                Fill in your details — we'll confirm instantly on WhatsApp.
              </p>

              <div className="mt-6 space-y-4">
                <Field label="Your Name" error={errors.name?.message}>
                  <input
                    {...register('name', { required: 'Name is required' })}
                    placeholder="e.g. Priya"
                    className={inputCls}
                  />
                </Field>

                <Field label="Phone Number" error={errors.phone?.message}>
                  <input
                    {...register('phone', {
                      required: 'Phone is required',
                      pattern: { value: /^[0-9+\s-]{8,15}$/, message: 'Enter a valid number' },
                    })}
                    placeholder="e.g. 98765 43210"
                    className={inputCls}
                  />
                </Field>

                <Field label="Service" error={errors.service?.message}>
                  <select {...register('service', { required: 'Select a service' })} className={inputCls}>
                    <option value="">Choose a service…</option>
                    {services.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field label="Message">
                  <textarea
                    {...register('message')}
                    rows={3}
                    placeholder="Tell us your preferred date, design ideas…"
                    className={inputCls}
                  />
                </Field>

                <button type="submit" className="btn-plum w-full">
                  <Send size={16} /> Send on WhatsApp
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

const inputCls =
  'w-full rounded-2xl border border-rose/25 bg-white/70 px-4 py-3 font-poppins text-sm text-ink placeholder:text-ink/40 outline-none transition-all focus:border-rose focus:bg-white focus:shadow-soft'

function Field({
  label,
  error,
  children,
}: {
  label: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div>
      <label className="mb-1.5 block font-inter text-xs font-semibold uppercase tracking-wider text-plum/80">
        {label}
      </label>
      {children}
      {error && <p className="mt-1 font-poppins text-xs text-rose">{error}</p>}
    </div>
  )
}

function InfoRow({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode
  label: string
  value: string
  href: string
}) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="flex items-start gap-3 group">
      <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gold-gradient text-white shadow-glow transition-transform group-hover:scale-110">
        {icon}
      </span>
      <span>
        <span className="block font-inter text-xs font-semibold uppercase tracking-wider text-rose">
          {label}
        </span>
        <span className="font-poppins text-sm text-ink/75">{value}</span>
      </span>
    </a>
  )
}
