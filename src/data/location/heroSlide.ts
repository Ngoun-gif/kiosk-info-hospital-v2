export type HeroSlide = {
  image: string
}

export const heroSlide: HeroSlide[] = [
  {
    image: new URL('@/assets/images/location/hero/1.png', import.meta.url).href,
  },
]