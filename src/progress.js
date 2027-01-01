import { EXERCISES, SETS } from './workout.js'

const PROGRESS = 'gymkind.progress'
const SAFETY = 'gymkind.safety'
const MAX_AGE_MS = 12 * 60 * 60 * 1000
const IN_PROGRESS = ['exercise', 'rest', 'cardio']

// Storage can be blocked (private browsing); the workout still has to work
function attempt(use) {
  try {
    return use()
  } catch {
    return null
  }
}

const isIndex = (n, count) => Number.isInteger(n) && n >= 0 && n < count

function isValid(s) {
  return ['piernas', 'torso', 'core'].includes(s?.area)
    && IN_PROGRESS.includes(s.phase)
    && isIndex(s.index, EXERCISES)
    && isIndex(s.set - 1, SETS)
    && Array.isArray(s.swapped) && s.swapped.length === EXERCISES
    && s.swapped.every(x => typeof x === 'boolean')
    && Number.isFinite(s.changedAt)
    && (s.phase === 'rest' ? Number.isFinite(s.restUntil) : s.restUntil === null)
}

export function saveProgress(state) {
  attempt(() => IN_PROGRESS.includes(state?.phase)
    ? localStorage.setItem(PROGRESS, JSON.stringify(state))
    : localStorage.removeItem(PROGRESS))
}

export function loadProgress(now) {
  const state = attempt(() => JSON.parse(localStorage.getItem(PROGRESS)))
  return isValid(state) && now - state.changedAt <= MAX_AGE_MS ? state : null
}

export function isSafetyAccepted() {
  return attempt(() => localStorage.getItem(SAFETY)) === 'yes'
}

export function acceptSafety() {
  attempt(() => localStorage.setItem(SAFETY, 'yes'))
}
