import { defineStore } from 'pinia'

export type Language = 'en' | 'kh'

export const useLanguageStore = defineStore('language', {
  state: () => ({
    current: 'en' as Language,
  }),

  actions: {
    setLanguage(lang: Language) {
      this.current = lang
    },

    toggleLanguage() {
      this.current = this.current === 'en' ? 'kh' : 'en'
    },
  },
})