import { useEffect, useRef, useState } from 'react'

// The interactive tile in the home collage.
export default function Stage() {
  const canvas = useRef(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let stop, gone = false
    import('./scene.js')
      .then(({ createScene }) => { if (!gone) stop = createScene(canvas.current) })
      .catch(() => setFailed(true))
    return () => { gone = true; stop?.() }
  }, [])

  return (
    <div className="tile stage">
      {failed
        ? <img className="stage-fallback" src="/logo.svg" alt="" />
        : <><canvas ref={canvas} aria-hidden="true" /><p className="stage-hint" aria-hidden="true">Go on, push them around.</p></>}
    </div>
  )
}
