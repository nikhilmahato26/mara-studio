interface LogoProps {
  variant?: 'dark' | 'light'
  compact?: boolean
}

export default function Logo({ variant = 'dark', compact = false }: LogoProps) {
  const sub = variant === 'light' ? 'text-cream/70' : 'text-plum/70'
  return (
    <div className="flex items-center gap-3 select-none">
      {/* Logo medallion */}
      <div className="relative h-20 w-20 overflow-hidden rounded-full bg-gold-gradient p-[2px] shadow-glow md:h-12 md:w-12">
        <img
          src="/logo.jpeg"
          alt="MaRa Studio 11"
          className="h-full w-full rounded-full object-cover"
        />
      </div>
      {!compact && (
        <div className="leading-none">
          <div className="flex items-baseline gap-1.5">
            <span className="font-cormorant text-xl font-bold tracking-wide text-gradient-rose md:text-2xl">
              MaRa
            </span>
            <span className="font-vibes text-2xl text-gold md:text-[1.7rem]">Studio</span>
            <span className="font-cormorant text-xl font-bold text-plum md:text-2xl">11</span>
          </div>
          <div className={`mt-0.5 font-vibes text-sm ${sub}`}>Nail by MaRa</div>
        </div>
      )}
    </div>
  )
}
