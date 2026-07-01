import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import SectionHeading from './SectionHeading'
import { IMG } from '../data/site'

const captions = [
  'Glossy Pastels',
  'Bridal Elegance',
  'Luxury Stones',
  'Soft Chrome',
  'Minimal Nudes',
  'Ombre Glow',
]

export default function Inspiration() {
  return (
    <section className="relative overflow-hidden bg-nude/60 py-24 md:py-28">
      <div className="pointer-events-none absolute right-0 bottom-0 h-72 w-72 rounded-full bg-rose-soft/25 blur-[120px]" />
      <div className="container-lux relative">
        <SectionHeading
          eyebrow="Inspiration"
          title="Nail"
          script="Inspiration"
          subtitle="Discover the season's most coveted looks — swipe through and save your favourite."
        />
      </div>

      <div className="mt-14">
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={24}
          slidesPerView={1.15}
          centeredSlides
          loop
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          breakpoints={{
            640: { slidesPerView: 2.2, centeredSlides: false },
            1024: { slidesPerView: 3.2, centeredSlides: false },
          }}
          className="!px-6 !pb-14 md:!px-10"
        >
          {IMG.inspiration.map((src, i) => (
            <SwiperSlide key={i}>
              <div className="group relative overflow-hidden rounded-[2rem] shadow-luxury">
                <img
                  src={src}
                  alt={captions[i]}
                  loading="lazy"
                  className="h-96 w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-plum/70 via-plum/10 to-transparent" />
                <div className="absolute inset-x-5 bottom-5">
                  <span className="font-vibes text-3xl text-cream drop-shadow">{captions[i]}</span>
                  <p className="font-poppins text-xs text-cream/80">MaRa Studio11 signature look</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}
