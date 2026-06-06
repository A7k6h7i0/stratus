import { AnimatedSection } from './AnimatedSection'
import { CurveDivider } from './CurveDivider'
import { testimonials } from '../data/content'

const cardAnimations = ['fadeLeft', 'fadeUp', 'fadeRight'] as const

export function Testimonials() {
  return (
    <section className="section-full bg-stratus-light py-16 sm:py-20 lg:py-28">
      <CurveDivider position="top" />
      <CurveDivider position="bottom" />

      <div className="site-gutter relative z-10 pt-6 sm:pt-8">
        <AnimatedSection className="mx-auto mb-10 max-w-3xl text-center sm:mb-14 lg:mb-20">
          <h2 className="font-sans text-[clamp(1.75rem,4vw,2.625rem)] text-stratus-text">
            What customers are saying
          </h2>
          <p className="mt-3 text-base leading-relaxed text-stratus-muted sm:mt-4 sm:text-lg">
            We&apos;ve had the opportunity to work with some great customers over
            the years, to help them streamline their processes and reach new
            heights.
          </p>
        </AnimatedSection>

        <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3 xl:gap-8">
          {testimonials.map((item, index) => (
            <AnimatedSection
              key={item.name}
              animation={cardAnimations[index]}
              delay={index * 0.1}
              className="flex h-full flex-col rounded-xl bg-white p-6 shadow-lg shadow-black/5 transition-transform duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-8"
            >
              <p className="mb-6 flex-1 text-sm italic leading-relaxed text-stratus-text sm:text-base">
                &ldquo;{item.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3 sm:gap-4">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="h-12 w-12 shrink-0 rounded-full object-cover ring-2 ring-stratus-primary/20 sm:h-14 sm:w-14"
                  width={56}
                  height={56}
                  loading="lazy"
                />
                <div className="min-w-0">
                  <div className="truncate font-sans font-semibold text-stratus-text">{item.name}</div>
                  <div className="text-sm text-stratus-muted">{item.role}</div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
