export const SETS = 3
export const EXERCISES = 5
export const REST_SECONDS = 90
export const TAP_GUARD_MS = 600

function advance(state) {
  if (state.set < SETS) return { phase: 'rest', set: state.set + 1 }
  if (state.index < EXERCISES - 1) return { phase: 'rest', index: state.index + 1, set: 1 }
  return { phase: 'cardio' }
}

// What each action changes, or null when it doesn't belong to the current phase
function change(state, { type, now }) {
  switch (`${state.phase} ${type}`) {
    case 'plan start':
      return { phase: 'exercise' }
    case 'exercise setDone': {
      const next = advance(state)
      return next.phase === 'rest' ? { ...next, restUntil: now + REST_SECONDS * 1000 } : next
    }
    case 'exercise swap':
      return { set: 1, swapped: state.swapped.map((s, i) => (i === state.index ? !s : s)) }
    case 'rest endRest':
      return { phase: 'exercise', restUntil: null }
    case 'cardio endCardio':
      return { phase: 'done' }
    default:
      return null
  }
}

export function workoutReducer(state, action) {
  if (action.type === 'restore') return { ...action.state, changedAt: action.now }
  if (action.type === 'choose') {
    return {
      area: action.area, phase: 'plan', index: 0, set: 1,
      swapped: Array(EXERCISES).fill(false), restUntil: null, changedAt: action.now,
    }
  }
  if (!state) return state

  // A double tap must not also press the button that appears on the next screen
  const elapsed = action.now - state.changedAt
  if (elapsed >= 0 && elapsed < TAP_GUARD_MS) return state

  if (action.type === 'home') return null
  const changes = change(state, action)
  return changes ? { ...state, ...changes, changedAt: action.now } : state
}

export function secondsLeft(state, now) {
  const seconds = Math.ceil((state.restUntil - now) / 1000)
  return Math.min(REST_SECONDS, Math.max(0, seconds))
}
