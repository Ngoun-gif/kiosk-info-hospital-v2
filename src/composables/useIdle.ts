import { onMounted, onUnmounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

export function useIdle(timeout = 30000) {
  const router = useRouter()
  const route = useRoute()

  let timer: number | null = null
  let isNavigating = false

  const goToSplash = () => {
    if (route.name === 'splash' || isNavigating) return

    isNavigating = true

    window.setTimeout(() => {
      router.replace({ name: 'splash' })
    }, 80)
  }

  const resetTimer = () => {
    if (timer !== null) {
      window.clearTimeout(timer)
    }

    isNavigating = false

    timer = window.setTimeout(() => {
      goToSplash()
    }, timeout)
  }

  const events = [
    'click',
    'touchstart',
    'touchmove',
    'mousemove',
    'mousedown',
    'keydown',
    'wheel',
  ] as const

  onMounted(() => {
    events.forEach((event) => {
      window.addEventListener(event, resetTimer, { passive: true })
    })

    resetTimer()
  })

  watch(
    () => route.fullPath,
    () => {
      resetTimer()
    },
  )

  onUnmounted(() => {
    events.forEach((event) => {
      window.removeEventListener(event, resetTimer)
    })

    if (timer !== null) {
      window.clearTimeout(timer)
    }
  })

  return {
    resetTimer,
  }
}
