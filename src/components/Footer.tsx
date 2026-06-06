import { Mail, MessageCircle, MapPin } from 'lucide-react'
import { images, recentPosts } from '../data/content'

const socialLinks = [
  { label: 'Facebook', icon: 'M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z' },
  { label: 'Twitter', icon: 'M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z' },
  { label: 'Instagram', icon: 'M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5z M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M17.5 6.5h.01' },
] as const

export function Footer() {
  return (
    <footer id="contact" className="section-full w-full bg-[#2a2a2a] text-gray-300">
      <div className="site-gutter py-12 sm:py-14 lg:py-16">
        <div className="grid w-full grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-12 xl:gap-16">
          <div className="min-w-0">
            <img
              src={images.logo}
              alt="Stratus"
              className="mb-5 h-6 brightness-0 invert sm:mb-6 sm:h-[30px]"
              width={120}
              height={30}
            />
            <h3 className="mb-3 font-sans text-lg text-white sm:mb-4">About Us</h3>
            <p className="mb-6 text-sm leading-relaxed">
              Stratus is a powerful WordPress theme designed for app, SaaS, &amp;
              tech startups, including all the important features you need to make
              your business successful.
            </p>
            <h3 className="mb-3 font-sans text-lg text-white">Payments Accepted</h3>
            <div className="flex flex-wrap gap-2 sm:gap-3">
              {['PayPal', 'Visa', 'MasterCard'].map((payment) => (
                <span
                  key={payment}
                  className="rounded border border-gray-600 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-gray-400 sm:px-3 sm:py-1.5 sm:text-xs"
                >
                  {payment}
                </span>
              ))}
            </div>
          </div>

          <div className="min-w-0">
            <h3 className="mb-3 font-sans text-lg text-white sm:mb-4">Contact Info</h3>
            <ul className="space-y-3 text-sm sm:space-y-4">
              <li>
                <a
                  href="mailto:contact@themovation.com"
                  className="flex items-start gap-3 break-all transition-colors hover:text-white sm:items-center"
                >
                  <Mail size={16} className="mt-0.5 shrink-0 text-stratus-accent sm:mt-0" />
                  contact@themovation.com
                </a>
              </li>
              <li>
                <a
                  href="tel:800-222-4545"
                  className="flex items-center gap-3 transition-colors hover:text-white"
                >
                  <MessageCircle size={16} className="shrink-0 text-stratus-accent" />
                  1-800-222-4545
                </a>
              </li>
              <li>
                <a href="#contact" className="flex items-center gap-3 transition-colors hover:text-white">
                  <MapPin size={16} className="shrink-0 text-stratus-accent" />
                  Location
                </a>
              </li>
            </ul>

            <h3 className="mb-3 mt-6 font-sans text-lg text-white sm:mb-4 sm:mt-8">Be Social</h3>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map(({ label, icon }) => (
                <a
                  key={label}
                  href="#0"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-600 text-gray-400 transition-all hover:border-stratus-primary hover:bg-stratus-primary hover:text-white"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                  >
                    <path d={icon} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div id="blog" className="min-w-0 sm:col-span-2 lg:col-span-1">
            <h3 className="mb-3 font-sans text-lg text-white sm:mb-4">Recent Posts</h3>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {recentPosts.map((post) => (
                <li key={post.title} className="border-b border-gray-700 pb-4 last:border-0">
                  <a href="#blog" className="block text-sm transition-colors hover:text-white">
                    {post.title}
                  </a>
                  <span className="mt-1 block text-xs text-gray-500">{post.date}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="w-full border-t border-gray-700 py-5 sm:py-6">
        <div className="site-gutter text-center text-xs text-gray-500 sm:text-sm">
          <p>
            &copy;{' '}
            <a href="https://1.envato.market/stratus" className="hover:text-white">
              Stratus
            </a>{' '}
            - Made by{' '}
            <a href="http://themovation.com" className="hover:text-white">
              Themovation
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
