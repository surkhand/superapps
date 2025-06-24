/**
 * Telegram WebApp helpers.
 */

export const tg = () => window.Telegram?.WebApp ?? null

/** Trigger haptic feedback if available. */
export function haptic(style = 'light') {
  tg()?.HapticFeedback?.impactOccurred(style)
}

/** Show a native Telegram popup. */
export function showPopup(message, title = '') {
  tg()?.showPopup({ title, message })
}

/** Close the mini-app. */
export function closeMiniApp() {
  tg()?.close()
}

/** Get the theme color or a fallback. */
export function themeColor(key, fallback = '#ffffff') {
  return tg()?.themeParams?.[key] ?? fallback
}
