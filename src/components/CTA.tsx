import { AnimatedSection } from './AnimatedSection'

export function CTA() {
  return (
    <section
      id="pricing"
      className="section-full w-full overflow-hidden bg-gradient-to-r from-stratus-primary via-[#0369a8] to-[#2575fc] py-14 sm:py-16 lg:py-20 xl:py-24"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.12),transparent_50%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(249,109,100,0.15),transparent_40%)]" />

      <div className="site-gutter relative z-10">
        <div className="w-full rounded-none border-y border-white/10 bg-white/10 p-6 backdrop-blur-sm sm:rounded-2xl sm:border sm:p-8 lg:p-12 xl:p-14">
          <div className="grid w-full items-center gap-6 sm:gap-8 lg:grid-cols-2 lg:gap-12">
            <AnimatedSection animation="fadeUp">
              <h2 className="font-sans text-[clamp(1.75rem,4vw,2.625rem)] leading-tight text-white">
                Level up your productivity
              </h2>
              <p className="mt-3 text-base text-white/85 sm:mt-4 sm:text-lg">
                Get started today and improve your workflow.
              </p>
            </AnimatedSection>

            <AnimatedSection
              animation="fadeUp"
              delay={0.1}
              className="flex w-full flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4 lg:justify-end"
            >
              <a
                href="#pricing"
                className="inline-flex w-full items-center justify-center rounded-full bg-white px-8 py-3.5 font-sans text-base font-semibold text-stratus-primary shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl sm:w-auto"
              >
                Get Started
              </a>
              <a
                href="#contact"
                className="inline-flex w-full items-center justify-center rounded-full border-2 border-white bg-transparent px-8 py-3.5 font-sans text-base font-semibold text-white transition-all hover:bg-white hover:text-stratus-primary sm:w-auto"
              >
                Request Demo
              </a>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  )
}
