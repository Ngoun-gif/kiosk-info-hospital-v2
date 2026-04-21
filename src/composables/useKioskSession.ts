import { computed, ref } from 'vue'

const lastRoute = ref<string | null>(null)
const lastRouteSavedAt = ref<number | null>(null)
const resumeExpiresAt = ref<number | null>(null)

function saveLastRoute(path: string) {
  lastRoute.value = path
  lastRouteSavedAt.value = Date.now()
}

function startResumeWindow(duration = 15000) {
  resumeExpiresAt.value = Date.now() + duration
}

function clearSession() {
  lastRoute.value = null
  lastRouteSavedAt.value = null
  resumeExpiresAt.value = null
}

function hasResumeRoute() {
  if (!lastRoute.value || !resumeExpiresAt.value) return false
  return Date.now() <= resumeExpiresAt.value
}

function getResumeRoute() {
  if (!hasResumeRoute()) return null
  return lastRoute.value
}

function consumeResumeRoute() {
  const route = getResumeRoute()
  if (!route) return null

  resumeExpiresAt.value = null
  return route
}

function clearExpiredResume() {
  if (resumeExpiresAt.value && Date.now() > resumeExpiresAt.value) {
    clearSession()
  }
}

export function useKioskSession() {
  return {
    lastRoute: computed(() => lastRoute.value),
    lastRouteSavedAt: computed(() => lastRouteSavedAt.value),
    resumeExpiresAt: computed(() => resumeExpiresAt.value),
    saveLastRoute,
    startResumeWindow,
    hasResumeRoute,
    getResumeRoute,
    consumeResumeRoute,
    clearExpiredResume,
    clearSession,
  }
}
