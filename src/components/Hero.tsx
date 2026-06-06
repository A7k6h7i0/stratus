import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { images } from '../data/content'

export function Hero() {
  return (
    <section className="section-full overflow-hidden bg-gradient-to-br from-white via-[#f0f7fc] to-[#e8f4fa] pt-16 sm:pt-20 lg:pt-0">
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-stratus-primary/5 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-stratus-accent/5 blur-3xl" />

      <div className="grid w-full items-center lg:min-h-[min(100vh,920px)] lg:grid-cols-2">
        <div className="site-gutter flex flex-col justify-center pb-8 pt-24 sm:pb-10 sm:pt-28 lg:py-24 xl:py-28">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl font-sans text-[clamp(2rem,5vw,3.25rem)] leading-[1.15] text-stratus-text"
          >
            Project Management Reimagined
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-4 max-w-xl text-base leading-relaxed text-stratus-muted sm:mt-5 sm:text-lg md:text-xl"
          >
            We provide all the best features so you can stop focusing on your
            project management and get back to your life&apos;s work.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 flex w-full flex-col gap-3 sm:mt-8 sm:w-auto sm:flex-row sm:flex-wrap sm:gap-4"
          >
            <a
              href="#pricing"
              className="inline-flex w-full items-center justify-center rounded-full bg-stratus-primary px-8 py-3.5 font-sans text-base font-semibold text-white shadow-lg shadow-stratus-primary/30 transition-all hover:-translate-y-0.5 hover:bg-[#03406f] sm:w-auto"
            >
              Get Started
            </a>
            <a
              href="#simple"
              className="inline-flex w-full items-center justify-center rounded-full border-2 border-stratus-primary bg-transparent px-8 py-3.5 font-sans text-base font-semibold text-stratus-primary transition-all hover:bg-stratus-primary hover:text-white sm:w-auto"
            >
              Learn More
            </a>
          </motion.div>

          <motion.a
            href="#simple"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="mt-8 hidden text-stratus-primary sm:mt-10 lg:inline-flex"
            aria-label="Scroll to features"
          >
            <motion.span animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
              <ChevronDown size={32} />
            </motion.span>
          </motion.a>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative w-full lg:h-full"
        >
          <motion.img
            src={images.hero}
            alt="Stratus project management dashboard"
            className="w-full object-contain object-center drop-shadow-2xl sm:px-0 lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[110%] lg:max-w-none lg:object-contain lg:object-right"
            width={859}
            height={556}
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
      </div>
    </section>
  )
}
