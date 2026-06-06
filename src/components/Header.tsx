import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ShoppingCart } from 'lucide-react'
import { images, navLinks } from '../data/content'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 w-full transition-all duration-300 ${
        scrolled ? 'bg-white/95 shadow-md backdrop-blur-md' : 'bg-white/80 backdrop-blur-sm lg:bg-transparent lg:backdrop-blur-none'
      }`}
    >
      <div className="site-gutter flex h-16 items-center justify-between sm:h-20">
        <a href="#" className="relative z-10 shrink-0">
          <img
            src={images.logo}
            alt="Stratus"
            className="h-6 w-auto sm:h-[30px]"
            width={120}
            height={30}
          />
        </a>

        <nav className="hidden items-center gap-4 xl:gap-8 xl:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="group relative whitespace-nowrap font-sans text-sm font-semibold text-stratus-text transition-colors hover:text-stratus-primary xl:text-[15px]"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 h-[3px] w-0 bg-stratus-primary transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 sm:gap-3 xl:flex">
          <button
            type="button"
            aria-label="Shopping cart"
            className="mr-1 text-stratus-text transition-colors hover:text-stratus-primary"
          >
            <ShoppingCart size={20} />
          </button>
          <a
            href="#contact"
            className="rounded-full border-2 border-stratus-primary px-4 py-2 font-sans text-xs font-semibold text-stratus-primary transition-all hover:bg-stratus-primary hover:text-white sm:px-5 sm:py-2.5 sm:text-sm"
          >
            Sign In
          </a>
          <a
            href="#pricing"
            className="rounded-full bg-stratus-primary px-4 py-2 font-sans text-xs font-semibold text-white shadow-lg shadow-stratus-primary/25 transition-all hover:-translate-y-0.5 hover:bg-[#03406f] sm:px-5 sm:py-2.5 sm:text-sm"
          >
            Get Started
          </a>
        </div>

        <button
          type="button"
          className="relative z-10 rounded-lg p-2 text-stratus-text xl:hidden"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMobileOpen((open) => !open)}
        >
          {mobileOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="w-full overflow-hidden border-t border-gray-100 bg-white xl:hidden"
          >
            <nav className="site-gutter flex flex-col gap-1 py-4 sm:py-6">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="rounded-lg px-3 py-3 font-sans text-base font-semibold text-stratus-text hover:bg-stratus-light hover:text-stratus-primary"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-4 flex flex-col gap-3 border-t border-gray-100 pt-4 sm:flex-row">
                <a
                  href="#contact"
                  className="flex-1 rounded-full border-2 border-stratus-primary px-5 py-3 text-center font-sans text-sm font-semibold text-stratus-primary"
                  onClick={() => setMobileOpen(false)}
                >
                  Sign In
                </a>
                <a
                  href="#pricing"
                  className="flex-1 rounded-full bg-stratus-primary px-5 py-3 text-center font-sans text-sm font-semibold text-white"
                  onClick={() => setMobileOpen(false)}
                >
                  Get Started
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
