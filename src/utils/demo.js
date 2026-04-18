export const DEMO_LIMIT = 7

const COUNT_KEY = 'mp_demo_count'
const MODE_KEY  = 'mp_demo_mode'

export const isDemoMode      = () => localStorage.getItem(MODE_KEY) === 'true'
export const setDemoMode     = () => localStorage.setItem(MODE_KEY, 'true')
export const clearDemoMode   = () => { localStorage.removeItem(MODE_KEY); localStorage.removeItem(COUNT_KEY) }

export const getDemoCount    = () => parseInt(localStorage.getItem(COUNT_KEY) || '0', 10)
export const incrementDemo   = () => localStorage.setItem(COUNT_KEY, getDemoCount() + 1)
export const isDemoExhausted = () => isDemoMode() && getDemoCount() >= DEMO_LIMIT
export const demoRemaining   = () => Math.max(0, DEMO_LIMIT - getDemoCount())
