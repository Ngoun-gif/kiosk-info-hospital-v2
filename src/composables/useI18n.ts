import { computed } from 'vue'
import { useLanguageStore } from '@/stores/useLanguageStore'
import { messages } from '@/locales'

function getNestedValue(obj: unknown, path: string): unknown {
  return path.split('.').reduce<unknown>((acc, key) => {
    if (acc && typeof acc === 'object' && key in acc) {
      return (acc as Record<string, unknown>)[key]
    }
    return undefined
  }, obj)
}

export function useI18n() {
  const langStore = useLanguageStore()

  const t = (key: string): string => {
    const value = getNestedValue(messages[langStore.current], key)

    if (typeof value === 'string') {
      return value
    }

    if (value == null) {
      return key
    }

    return String(value)
  }

  return {
    t,
    currentLang: computed(() => langStore.current),
  }
}