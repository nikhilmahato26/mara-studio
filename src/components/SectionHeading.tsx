import { motion } from 'framer-motion'
import { fadeUp, viewport } from '../lib/anim'

interface Props {
  eyebrow: string
  title: string
  script?: string
  subtitle?: string
  center?: boolean
}

export default function SectionHeading({ eyebrow, title, script, subtitle, center = true }: Props) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      className={center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}
    >
      <span className="section-eyebrow">{eyebrow}</span>
      <h2 className="heading-serif mt-2 text-4xl md:text-5xl">
        {title}
        {script && (
          <span className="ml-2 font-vibes text-4xl font-normal text-gradient-rose md:text-5xl">
            {script}
          </span>
        )}
      </h2>
      {subtitle && (
        <p className="mt-4 font-poppins text-ink/65 md:text-lg">{subtitle}</p>
      )}
    </motion.div>
  )
}
