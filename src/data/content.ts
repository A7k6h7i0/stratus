/** Verified image URLs from the official Stratus SaaS 2 demo */
export const images = {
  logo: 'https://stratus.themovation.com/wp-content/uploads/2022/09/Stratus-logo-blu@2x-1.png',
  hero: 'https://stratus.themovation.com/wp-content/uploads/2019/03/SaaS-1.png',
  circle: 'https://stratus.themovation.com/wp-content/uploads/2019/03/circle1.png',
  feature1: 'https://stratus.themovation.com/wp-content/uploads/2019/03/SaaS-2.png',
  feature2: 'https://stratus.themovation.com/wp-content/uploads/2019/03/SaaS-3.png',
  feature3: 'https://stratus.themovation.com/wp-content/uploads/2019/03/SaaS-4.png',
  feature4: 'https://stratus.themovation.com/wp-content/uploads/2019/03/SaaS-5.png',
  testimonials: {
    tina: 'https://stratus.themovation.com/wp-content/uploads/2019/03/testimonial-5-100x100.jpg',
    jake: 'https://stratus.themovation.com/wp-content/uploads/2019/03/testimonial-4-100x100.jpg',
    kim: 'https://stratus.themovation.com/wp-content/uploads/2017/09/testimonial-1.jpg',
  },
  press: [
    {
      src: 'https://stratus.themovation.com/wp-content/uploads/2018/01/tech-reviews.png',
      alt: 'Tech Reviews',
    },
    {
      src: 'https://stratus.themovation.com/wp-content/uploads/2018/01/info-daily.png',
      alt: 'Info Daily',
    },
    {
      src: 'https://stratus.themovation.com/wp-content/uploads/2018/01/komodo.png',
      alt: 'Komodo',
    },
    {
      src: 'https://stratus.themovation.com/wp-content/uploads/2018/01/las-santos-times.png',
      alt: 'Los Santos Times',
    },
  ],
} as const

export const navLinks = [
  { label: 'Home', href: '#' },
  { label: 'Features', href: '#simple' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contact', href: '#contact' },
] as const

export const features = [
  {
    label: 'Intuitive',
    title: 'Get setup quickly',
    description:
      'Our streamlined process will have you up and running in hours - not weeks.',
    image: images.feature1,
    imageFirst: true,
  },
  {
    label: 'Work together',
    title: 'Built for collaboration',
    description:
      'A phenomenal tool on its own, but made even better connected with your team.',
    image: images.feature2,
    imageFirst: false,
  },
  {
    label: 'Web and apps',
    title: 'Accessible on all your devices',
    description:
      'Start on your desktop, continue on your tablet, and wrap up on your phone. Easy as that.',
    image: images.feature3,
    imageFirst: true,
  },
  {
    label: 'Available 24/7',
    title: 'Backed by an amazing support team',
    description:
      "If you have a question or an issue, we're here every step of the way when you need us!",
    image: images.feature4,
    imageFirst: false,
  },
] as const

export const testimonials = [
  {
    quote:
      "There are a lot of platforms out there - and I've tried them all. Stratus stands out head and shoulders above the rest!",
    name: 'Tina Jones',
    role: 'Customer',
    avatar: images.testimonials.tina,
  },
  {
    quote:
      'We were a bit reluctant to try yet another system, but the customer onboarding alone had us very impressed from the get go!',
    name: 'Jake Warren',
    role: 'Customer',
    avatar: images.testimonials.jake,
  },
  {
    quote:
      "Whenever my team has had any question or issue, Stratus has been there 24/7 to help right away. It's been a real breath of fresh air.",
    name: 'Kim Smith',
    role: 'Customer',
    avatar: images.testimonials.kim,
  },
] as const

export const recentPosts = [
  { title: 'Envisioning The Future of AGI and Beyond', date: 'May 13, 2023' },
  { title: 'The Evolution of Work With AI', date: 'April 2, 2023' },
  { title: 'Is The AI Revolution Now Upon Us?', date: 'March 10, 2023' },
  { title: 'Banking With Digital Currency', date: 'March 1, 2022' },
] as const
