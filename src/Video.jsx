import { useState } from 'react'

export const LICENSE_URL = 'https://creativecommons.org/licenses/by-sa/4.0/deed.es'

function WgerClip({ name, video, onError }) {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  const file = `${import.meta.env.BASE_URL}videos/${video.slug}`
  return (
    <figure>
      <video className="media" src={`${file}.mp4`} poster={`${file}.jpg`} aria-label={`Video: ${name}`}
        autoPlay={!still} muted loop playsInline controls onError={onError} />
      <figcaption>
        Video: {video.author}, wger, <a href={LICENSE_URL} target="_blank" rel="noreferrer">CC BY-SA 4.0</a>
      </figcaption>
    </figure>
  )
}

function YouTubeClip({ name, video, onError }) {
  const [open, setOpen] = useState(false)
  return (
    <figure>
      {open
        ? <iframe className="media" title={`Video: ${name}`} allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin" allowFullScreen
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&playsinline=1&rel=0`} />
        : <button className="media play" onClick={() => (navigator.onLine ? setOpen(true) : onError())}>
            <span aria-hidden="true" className="triangle" />
            Ver video
          </button>}
      {/* A blocked or slow iframe reports no error, so always say what to do */}
      {open && <p className="soft">Si el video no carga, sigue los pasos de abajo.</p>}
      <figcaption>YouTube: {video.title}, de {video.channel}</figcaption>
    </figure>
  )
}

export function Video({ exercise: { name, video } }) {
  const [failed, setFailed] = useState(false)
  if (failed) return <p className="notice" role="status">El video no cargó. Puedes seguir los pasos de abajo.</p>
  const Clip = video.type === 'wger' ? WgerClip : YouTubeClip
  return <Clip name={name} video={video} onError={() => setFailed(true)} />
}
