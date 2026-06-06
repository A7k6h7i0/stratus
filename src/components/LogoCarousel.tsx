import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Autoplay } from 'swiper/modules'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { AnimatedSection } from './AnimatedSection'
import { images } from '../data/content'

export function LogoCarousel() {
  return (
    <section className="section-full w-full overflow-hidden bg-white py-12 sm:py-16 lg:py-20">
      <AnimatedSection animation="fadeIn" className="w-full">
        <div className="relative w-full">
          <Swiper
            modules={[Navigation, Autoplay]}
            spaceBetween={24}
            slidesPerView={1.5}
            centeredSlides={false}
            navigation={{
              prevEl: '.logo-prev',
              nextEl: '.logo-next',
            }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            speed={800}
            loop
            breakpoints={{
              480: { slidesPerView: 2, spaceBetween: 32 },
              640: { slidesPerView: 2.5, spaceBetween: 36 },
              768: { slidesPerView: 3, spaceBetween: 40 },
              1024: { slidesPerView: 4, spaceBetween: 48 },
              1280: { slidesPerView: 5, spaceBetween: 56 },
              1536: { slidesPerView: 6, spaceBetween: 64 },
            }}
            className="logo-carousel !px-4 sm:!px-8 md:!px-12 lg:!px-16 xl:!px-20"
          >
            {images.press.map((logo) => (
              <SwiperSlide key={logo.alt}>
                <div className="flex h-20 items-center justify-center px-2 grayscale transition-all duration-300 hover:grayscale-0 sm:h-24">
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    className="max-h-12 w-auto max-w-full object-contain sm:max-h-16"
                    loading="lazy"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          <button
            type="button"
            aria-label="Previous logos"
            className="logo-prev absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full border border-gray-200 bg-white p-1.5 text-stratus-primary shadow-sm transition-all hover:border-stratus-primary hover:bg-stratus-primary hover:text-white sm:left-4 sm:p-2 md:left-6 lg:left-10"
          >
            <ChevronLeft size={20} className="sm:h-[22px] sm:w-[22px]" />
          </button>
          <button
            type="button"
            aria-label="Next logos"
            className="logo-next absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full border border-gray-200 bg-white p-1.5 text-stratus-primary shadow-sm transition-all hover:border-stratus-primary hover:bg-stratus-primary hover:text-white sm:right-4 sm:p-2 md:right-6 lg:right-10"
          >
            <ChevronRight size={20} className="sm:h-[22px] sm:w-[22px]" />
          </button>
        </div>
      </AnimatedSection>
    </section>
  )
}
