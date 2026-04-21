import { onMounted, onUnmounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useKioskSession } from '@/composables/useKioskSession'

type UseIdleOptions = {
  redirectTimeout?: number
  clearTimeout?: number
}

export function useIdle(options: UseIdleOptions = {}) {
  const { redirectTimeout = 45000, clearTimeout = 60000 } = options

  const router = useRouter()
  const route = useRoute()
  const kioskSession = useKioskSession()

  let redirectTimer: number | null = null
  let clearTimer: number | null = null
  let isNavigatingToSplash = false

  const events = [
    'click',
    'touchstart',
    'touchmove',
    'mousemove',
    'mousedown',
    'keydown',
    'wheel',
  ] as const

  const clearTimers = () => {
    if (redirectTimer !== null) {
      window.clearTimeout(redirectTimer)
      redirectTimer = null
    }

    if (clearTimer !== null) {
      window.clearTimeout(clearTimer)
      clearTimer = null
    }
  }

  const startTimers = () => {
    clearTimers()

    redirectTimer = window.setTimeout(() => {
      goToSplash()
    }, redirectTimeout)

    clearTimer = window.setTimeout(() => {
      kioskSession.clearSession()
    }, clearTimeout)
  }

  const goToSplash = () => {
    if (route.name === 'splash' || isNavigatingToSplash) return

    kioskSession.saveLastRoute(route.fullPath)
    kioskSession.startResumeWindow(clearTimeout - redirectTimeout)

    isNavigatingToSplash = true

    window.setTimeout(() => {
      router.replace({ name: 'splash' })
    }, 80)
  }

  const handleActivity = () => {
    kioskSession.clearExpiredResume()

    // while splash is showing, activity should not restart
    // the normal browsing session unless user actually resumes
    if (route.name === 'splash') return

    isNavigatingToSplash = false
    startTimers()
  }

  onMounted(() => {
    events.forEach((event) => {
      window.addEventListener(event, handleActivity, { passive: true })
    })

    startTimers()
  })

  watch(
    () => route.fullPath,
    () => {
      // do not restart timers when the app auto-redirects to splash
      if (route.name === 'splash') return

      isNavigatingToSplash = false
      handleActivity()
    },
  )

  onUnmounted(() => {
    events.forEach((event) => {
      window.removeEventListener(event, handleActivity)
    })

    clearTimers()
  })

  return {
    resetTimer: handleActivity,
  }
}
