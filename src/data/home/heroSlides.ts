export type HeroSlide = {
  id: number
  title: string
  subtitle: string
  description: string
  image: string
  buttonText?: string
  buttonLink?: string
}

export const heroSlides: HeroSlide[] = [
  {
    id: 1,
    title: 'hero1Title',
    subtitle: 'hero1Subtitle',
    description: 'hero1Description',
    image: new URL('@/assets/images/home/hero/1.png', import.meta.url).href,
    buttonText: 'hero1Button',
    buttonLink: '/services',
  },
  {
    id: 2,
    title: 'hero2Title',
    subtitle: 'hero2Subtitle',
    description: 'hero2Description',
    image: new URL('@/assets/images/home/hero/2.png', import.meta.url).href,
    buttonText: 'hero2Button',
    buttonLink: '/doctors',
  },
  {
    id: 3,
    title: 'hero3Title',
    subtitle: 'hero3Subtitle',
    description: 'hero3Description',
    image: new URL('@/assets/images/home/hero/3.png', import.meta.url).href,
    buttonText: 'hero3Button',
    buttonLink: '/specialties',
  },
  {
    id: 4,
    title: 'hero4Title',
    subtitle: 'hero4Subtitle',
    description: 'hero4Description',
    image: new URL('@/assets/images/home/hero/4.png', import.meta.url).href,
    buttonText: 'hero4Button',
    buttonLink: '/contact',
  },
  {
    id: 5,
    title: 'hero5Title',
    subtitle: 'hero5Subtitle',
    description: 'hero5Description',
    image: new URL('@/assets/images/home/hero/5.png', import.meta.url).href,
    buttonText: 'hero5Button',
    buttonLink: '/about',
  },
  {
    id: 6,
    title: 'hero6Title',
    subtitle: 'hero6Subtitle',
    description: 'hero6Description',
    image: new URL('@/assets/images/home/hero/6.png', import.meta.url).href,
    buttonText: 'hero6Button',
    buttonLink: '/location',
  },
]