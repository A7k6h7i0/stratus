import { AnimatedSection, FloatingOrb } from './AnimatedSection'
import { features, images } from '../data/content'

function FeatureBlock({
  label,
  title,
  description,
  image,
  imageFirst,
  index,
}: (typeof features)[number] & { index: number }) {
  const textContent = (
    <AnimatedSection
      animation={imageFirst ? 'fadeRight' : 'fadeLeft'}
      delay={index * 0.05}
    >
      <h6 className="mb-2 font-sans text-xs font-semibold uppercase tracking-wider text-stratus-primary sm:text-sm">
        {label}
      </h6>
      <h3 className="mb-3 font-sans text-[clamp(1.5rem,3vw,2rem)] leading-tight text-stratus-text sm:mb-4">
        {title}
      </h3>
      <p className="text-sm leading-relaxed text-stratus-muted sm:text-base">{description}</p>
    </AnimatedSection>
  )

  const imageContent = (
    <AnimatedSection animation="fadeIn" delay={0.1 + index * 0.05} className="h-full w-full">
      <img
        src={image}
        alt={title}
        className="h-full w-full object-contain object-center transition-transform duration-500 hover:scale-[1.02] sm:object-cover sm:object-center lg:max-h-[min(520px,70vh)] lg:object-contain"
        loading="lazy"
      />
    </AnimatedSection>
  )

  return (
    <div className="grid w-full items-center lg:grid-cols-2">
      {/* Text column */}
      <div
        className={`site-gutter py-10 sm:py-12 lg:py-16 ${
          imageFirst ? 'lg:order-2' : 'lg:order-1'
        }`}
      >
        {textContent}
      </div>

      {/* Image column — bleeds to viewport edge */}
      <div
        className={`relative w-full overflow-hidden bg-stratus-light/40 lg:bg-transparent ${
          imageFirst ? 'lg:order-1' : 'lg:order-2'
        }`}
      >
        <div
          className={`w-full lg:w-[calc(100%+1px)] ${
            imageFirst ? 'lg:-ml-px lg:pr-0' : 'lg:-mr-px lg:pl-0'
          }`}
        >
          {imageContent}
        </div>
      </div>
    </div>
  )
}

export function Features() {
  return (
    <section id="simple" className="section-full overflow-hidden bg-white">
      <FloatingOrb className="-left-40 top-20 hidden h-72 w-72 lg:block" />
      <FloatingOrb className="-right-32 bottom-40 hidden h-56 w-56 lg:block" />

      <div className="site-gutter site-gutter-y text-center">
        <AnimatedSection className="mx-auto max-w-3xl">
          <img
            src={images.circle}
            alt=""
            aria-hidden
            className="pointer-events-none mx-auto mb-6 h-32 w-32 opacity-10 sm:h-40 sm:w-40 lg:absolute lg:left-1/2 lg:top-32 lg:-translate-x-1/2"
          />
          <h2 className="font-sans text-[clamp(1.75rem,4vw,2.625rem)] text-stratus-text">
            Powerful, yet simple
          </h2>
          <p className="mt-3 text-base leading-relaxed text-stratus-muted sm:mt-4 sm:text-lg">
            Everything has been intentionally designed to include the features you
            want, right where you need them - without being overly complicated.
          </p>
        </AnimatedSection>
      </div>

      <div className="flex w-full flex-col gap-0 pb-12 sm:pb-16 lg:pb-20">
        {features.map((feature, index) => (
          <FeatureBlock key={feature.label} {...feature} index={index} />
        ))}
      </div>
    </section>
  )
}
