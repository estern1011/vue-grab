import { computed, onMounted, ref } from 'vue'

/**
 * Shortcut labels in the visitor's platform notation (Option on macOS).
 * Detected after mount so server-rendered markup stays the same.
 */
export function useKeyLabels() {
  const isMac = ref(false)
  onMounted(() => {
    const platform = (navigator as any).userAgentData?.platform || navigator.platform || navigator.userAgent
    isMac.value = /Mac|iPhone|iPad|iPod/i.test(platform)
  })
  return computed(() => isMac.value
    ? { toggle: '⌥⇧V', navigate: '⌥↑↓', navigateHint: '⌥ Option+↑/↓' }
    : { toggle: 'Alt+Shift+V', navigate: 'Alt+↑↓', navigateHint: 'Alt+↑/↓' })
}
