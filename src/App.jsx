import { useEffect, useReducer, useState } from 'react'
import { workoutReducer } from './workout.js'
import { acceptSafety, isSafetyAccepted, saveProgress } from './progress.js'
import { Cardio, Credits, Exercise, Finish, Home, Plan, Rest, Safety } from './screens.jsx'

function useScreenOn(active) {
  useEffect(() => {
    if (!active || !navigator.wakeLock) return
    let lock
    let stopped = false
    const request = async () => {
      if (document.visibilityState !== 'visible') return
      try {
        const granted = await navigator.wakeLock.request('screen')
        if (stopped) granted.release()
        else lock = granted
      } catch {
        // The phone can refuse, for example on low battery
      }
    }
    request()
    // The phone drops the lock whenever the page is hidden
    document.addEventListener('visibilitychange', request)
    return () => {
      stopped = true
      document.removeEventListener('visibilitychange', request)
      lock?.release()
    }
  }, [active])
}

export default function App() {
  const [workout, dispatch] = useReducer(workoutReducer, null)
  const [page, setPage] = useState(null) // 'safety', 'credits' or null
  const [accepted, setAccepted] = useState(isSafetyAccepted)
  const send = (type, details) => dispatch({ type, now: Date.now(), ...details })
  const phase = workout?.phase

  // An earlier unfinished workout stays saved until another one starts
  useEffect(() => {
    if (workout && workout.phase !== 'plan') saveProgress(workout)
  }, [workout])

  useScreenOn(phase === 'exercise' || phase === 'rest' || phase === 'cardio')

  function acceptAndStart() {
    acceptSafety()
    setAccepted(true)
    setPage(null)
    send('start')
  }

  function screen() {
    if (page === 'credits') return <Credits onBack={() => setPage(null)} />
    if (page === 'safety') return <Safety onAccept={acceptAndStart} />
    switch (phase) {
      case 'plan':
        return <Plan workout={workout} send={send} onStart={() => (accepted ? send('start') : setPage('safety'))} />
      case 'exercise':
        return <Exercise key={`${workout.index}-${workout.swapped[workout.index]}`} workout={workout} send={send} />
      case 'rest':
        return <Rest workout={workout} send={send} />
      case 'cardio':
        return <Cardio send={send} />
      case 'done':
        return <Finish workout={workout} send={send} />
      default:
        return <Home send={send} onCredits={() => setPage('credits')} />
    }
  }

  return <div className="app" data-area={workout?.area}>{screen()}</div>
}
