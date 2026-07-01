import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import { Star, Quote } from 'lucide-react'
import 'swiper/css'
import 'swiper/css/pagination'
import SectionHeading from './SectionHeading'

const reviews = [
  {
    name: 'Priya',
    text: 'My nails have never looked this beautiful. The attention to detail is simply amazing.',
  },
  {
    name: 'Keerthana',
    text: 'Very hygienic, professional and premium service. Highly recommended.',
  },
  {
    name: 'Divya',
    text: 'I loved my bridal nail extensions. Beautiful work — every guest complimented them.',
  },
  {
    name: 'Harini',
    text: 'The designs are elegant and long lasting. MaRa is truly an artist.',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative overflow-hidden py-24 md:py-28">
      <div className="pointer-events-none absolute left-0 top-10 h-72 w-72 rounded-full bg-gold-light/25 blur-[120px]" />
      <div className="container-lux relative">
        <SectionHeading
          eyebrow="Testimonials"
          title="Loved by Our"
          script="Clients"
          subtitle="Real words from women who left our studio feeling confident and radiant."
        />

        <div className="mt-14">
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={24}
            slidesPerView={1}
            loop
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            breakpoints={{ 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
            className="!pb-14"
          >
            {reviews.map((r) => (
              <SwiperSlide key={r.name} className="!h-auto">
                <div className="flex h-full flex-col rounded-3xl glass-rose p-7 shadow-soft">
                  <Quote className="text-rose/40" size={34} />
                  <div className="mt-3 flex gap-1 text-gold">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} className="fill-gold" />
                    ))}
                  </div>
                  <p className="mt-4 flex-1 font-cormorant text-xl italic leading-relaxed text-ink/80">
                    “{r.text}”
                  </p>
                  <div className="mt-6 flex items-center gap-3">
                    <div className="grid h-11 w-11 place-items-center rounded-full bg-gold-gradient font-cormorant text-lg font-bold text-white">
                      {r.name[0]}
                    </div>
                    <div>
                      <p className="font-poppins font-semibold text-plum">{r.name}</p>
                      <p className="font-poppins text-xs text-ink/55">Verified Client</p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  )
}
