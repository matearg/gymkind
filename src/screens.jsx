import { useEffect, useRef, useState } from 'react'
import { AREAS, getArea, getExercise } from './routines.js'
import { loadProgress } from './progress.js'
import { EXERCISES, SETS, TAP_GUARD_MS, secondsLeft } from './workout.js'
import { LICENSE_URL, Video } from './Video.jsx'

// Each screen starts at the top, with the screen reader on its title
function Title({ children }) {
  const heading = useRef(null)
  useEffect(() => {
    window.scrollTo(0, 0)
    heading.current.focus({ preventScroll: true })
  }, [])
  return <h1 ref={heading} tabIndex={-1}>{children}</h1>
}

// Progress stays saved, so the start screen offers to continue
const Exit = ({ send }) => <button className="link exit" onClick={() => send('home')}>Salir</button>

const Steps = ({ items }) => <ul className="steps">{items.map(item => <li key={item}>{item}</li>)}</ul>

function measure({ seconds, perSide }) {
  return `${seconds ? `${seconds} segundos` : '12 repeticiones'}${perSide ? ' por lado' : ''}`
}

export function Home({ send, onCredits }) {
  const [saved] = useState(() => loadProgress(Date.now()))
  return (
    <>
      <main>
        {saved && (
          <section className="resume" data-area={saved.area}>
            <h2>Tienes un entrenamiento sin terminar</h2>
            <p>{getArea(saved.area).name}, {saved.phase === 'cardio' ? 'caminata final' : `ejercicio ${saved.index + 1} de ${EXERCISES}`}</p>
            <button className="button" onClick={() => send('restore', { state: saved })}>Continuar</button>
          </section>
        )}
        <p className="notice"><strong>Esto es solo un concepto.</strong> Ningún entrenador ni profesional de la salud revisó los ejercicios.</p>
        <Title>¿Qué quieres entrenar hoy?</Title>
        {AREAS.map(area => (
          <button key={area.id} className="area" data-area={area.id} onClick={() => send('choose', { area: area.id })}>
            <span className="plate" aria-hidden="true" />
            <span><strong>{area.name}</strong><span className="soft">{area.muscles}</span></span>
          </button>
        ))}
      </main>
      <footer className="plain"><button className="link" onClick={onCredits}>Créditos</button></footer>
    </>
  )
}

export function Plan({ workout, send, onStart }) {
  const area = getArea(workout.area)
  return (
    <>
      <main>
        <Title>{area.name}</Title>
        <p>{EXERCISES} ejercicios, {SETS} series de cada uno. Una serie es hacer todas las repeticiones seguidas. Después descansas.</p>
        <ol className="plan">
          {area.exercises.map(({ main }) => (
            <li key={main.name}><strong>{main.name}</strong><span className="soft">{main.muscle}</span></li>
          ))}
          <li><strong>Caminata inclinada</strong><span className="soft">Corazón y piernas, 30 minutos</span></li>
        </ol>
      </main>
      <footer>
        <button className="button" onClick={onStart}>Empezar</button>
        <button className="button alt" onClick={() => send('home')}>Elegir otra área</button>
      </footer>
    </>
  )
}

export function Safety({ onAccept }) {
  const [shownAt] = useState(() => performance.now())
  // The second tap of a double tap on "Empezar" must not dismiss this note
  const accept = () => { if (performance.now() - shownAt >= TAP_GUARD_MS) onAccept() }
  return (
    <>
      <main>
        <Title>Antes de empezar</Title>
        <p>Consulta primero con tu médico si tienes una lesión, un problema del corazón o un embarazo.</p>
        <p className="avoid"><strong>Detente</strong> si sientes un dolor fuerte, dolor en el pecho o mareo.</p>
      </main>
      <footer><button className="button" onClick={accept}>Entendido</button></footer>
    </>
  )
}

export function Exercise({ workout, send }) {
  const exercise = getExercise(workout)
  return (
    <>
      <main>
        <Exit send={send} />
        <div className="bar" role="img" aria-label={`Ejercicio ${workout.index + 1} de ${EXERCISES}`}>
          {Array.from({ length: EXERCISES }, (_, i) => <i key={i} className={i <= workout.index ? 'on' : ''} />)}
        </div>
        <div>
          <Title>{exercise.name}</Title>
          <p className="muscle">Trabaja: {exercise.muscle}</p>
        </div>
        <p>{exercise.find}</p>
        <Video exercise={exercise} />
        <p className="count"><span>Serie {workout.set} de {SETS}</span><span>{measure(exercise)}</span></p>
        <h2>Prepárate</h2>
        <Steps items={exercise.setup} />
        {exercise.weight && <><h2>¿Cuánto peso?</h2><p>{exercise.weight}</p></>}
        <h2>Haz el movimiento</h2>
        <Steps items={exercise.steps} />
        <p className="avoid"><strong>Evita</strong> {exercise.avoid}</p>
      </main>
      <footer>
        <button className="button" onClick={() => send('setDone')}>Serie terminada</button>
        <button className="button alt" onClick={() => send('swap')}>Cambiar ejercicio</button>
      </footer>
    </>
  )
}

export function Rest({ workout, send }) {
  const [now, setNow] = useState(Date.now)
  const left = secondsLeft(workout, now)

  useEffect(() => {
    const tick = () => {
      setNow(Date.now())
      if (secondsLeft(workout, Date.now()) === 0) send('endRest')
    }
    const timer = setInterval(tick, 250)
    document.addEventListener('visibilitychange', tick)
    return () => {
      clearInterval(timer)
      document.removeEventListener('visibilitychange', tick)
    }
  }, [workout])

  return (
    <main className="rest">
      <Exit send={send} />
      <Title>Descansa</Title>
      <p className="clock" role="timer">{Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}</p>
      <p>Sigue: {getExercise(workout).name}, serie {workout.set} de {SETS}</p>
      <button className="button" onClick={() => send('endRest')}>Seguir ahora</button>
    </main>
  )
}

export function Cardio({ send }) {
  return (
    <>
      <main>
        <Exit send={send} />
        <div>
          <Title>Caminata inclinada</Title>
          <p className="muscle">Trabaja: corazón y piernas</p>
        </div>
        <p>Es lo último de hoy. Busca la caminadora, también llamada cinta de correr: una banda que se mueve, con una pantalla al frente.</p>
        <p className="count"><span>30 a 60 minutos</span></p>
        <h2>Prepárate</h2>
        <Steps items={[
          'Sujétate de las barandas y pon un pie a cada lado de la banda, sin pisarla.',
          'Engancha el clip de seguridad a tu ropa. Si te alejas demasiado, la máquina se detiene.',
          'Toca el botón de inicio, que suele decir Start, y súbete cuando la banda se mueva despacio.',
        ]} />
        <h2>Ajusta la máquina</h2>
        <Steps items={[
          'Velocidad (Speed): súbela poco a poco hasta caminar a paso ligero. Debes poder hablar sin quedarte sin aire.',
          'Inclinación (Incline): empieza en 2 o 3. Es una subida suave.',
          'Si te cuesta hablar, baja la velocidad o la inclinación.',
        ]} />
        <h2>¿Cuánto tiempo?</h2>
        <p>Empieza con 30 minutos. Con las semanas, sube de a poco el tiempo o la inclinación, hasta llegar a 60 minutos si te sientes bien.</p>
        <p className="avoid"><strong>Evita</strong> bajarte con la banda en movimiento. Toca Stop, sujétate y espera a que se detenga.</p>
      </main>
      <footer>
        <button className="button" onClick={() => send('endCardio')}>Terminé</button>
        <button className="button alt" onClick={() => send('endCardio')}>Saltar</button>
      </footer>
    </>
  )
}

export function Finish({ workout, send }) {
  const area = getArea(workout.area).name.toLowerCase()
  const others = AREAS.filter(a => a.id !== workout.area).map(a => a.name.toLowerCase())
  return (
    <>
      <main>
        <Title>Terminaste tu entrenamiento de {area}</Title>
        <p>Hiciste {EXERCISES} ejercicios y {EXERCISES * SETS} series.</p>
        <p>Deja descansar esta zona uno o dos días. La próxima vez, entrena {others.join(' o ')}.</p>
      </main>
      <footer><button className="button" onClick={() => send('home')}>Volver al inicio</button></footer>
    </>
  )
}

export function Credits({ onBack }) {
  const clips = AREAS.flatMap(a => a.exercises.flatMap(e => [e.main, e.alt])).filter(e => e.video.type === 'wger')
  return (
    <>
      <main>
        <Title>Créditos</Title>
        <p>
          Estos videos vienen de wger y tienen licencia <a href={LICENSE_URL} target="_blank" rel="noreferrer">CC BY-SA 4.0</a>.
          Cambios: tamaño reducido, sin sonido. Nuestras copias mantienen la misma licencia.
        </p>
        <ul className="plan">
          {clips.map(({ name, video }) => (
            <li key={video.slug}>
              <strong>{name}</strong>
              <span>{video.author}, <a href={video.source} target="_blank" rel="noreferrer" aria-label={`Video original de ${name}`}>video original</a></span>
            </li>
          ))}
        </ul>
        <p>Los demás videos se ven desde YouTube y pertenecen a sus autores.</p>
      </main>
      <footer><button className="button" onClick={onBack}>Volver</button></footer>
    </>
  )
}
