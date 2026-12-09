import { useEffect, useRef, useState } from 'react'
import { services } from './content.js'

// The interactive tile in the home collage. The service buttons work without 3D.
export default function Stage() {
  const canvas = useRef(null)
  const figure = useRef(null)
  const [state, setState] = useState('loading')
  const [active, setActive] = useState(null)

  useEffect(() => {
    let gone = false
    import('./scene.js')
      .then(({ createScene }) => createScene(canvas.current))
      .then((scene) => {
        if (gone) return scene.dispose()
        figure.current = scene
        setState('ready')
      })
      .catch(() => setState('failed'))
    return () => { gone = true; figure.current?.dispose(); figure.current = null }
  }, [])

  useEffect(() => { figure.current?.show(active ?? 'logo') }, [active, state])

  return (
    <div className="tile stage">
      {state === 'failed'
        ? <img className="stage-fallback" src="/logo.svg" alt="" />
        : <canvas ref={canvas} aria-hidden="true" />}
      <div className="picks" role="group" aria-label="Reshape the figure by service">
        {services.map((s) => (
          <button key={s.id} type="button" aria-pressed={active === s.id}
            onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(s.id)}
            onFocus={() => setActive(s.id)}
            onClick={() => setActive(s.id)}>
            {s.name}
          </button>
        ))}
      </div>
    </div>
  )
}
