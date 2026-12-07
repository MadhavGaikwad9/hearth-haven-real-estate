import { lazy, Suspense, useEffect, useRef, useState } from 'react'

const RoomTourScene = lazy(() => import('./RoomTourScene'))

export default function LazyRoomTour({ room }) {
  const container = useRef(null)
  const supportsIntersectionObserver = typeof IntersectionObserver !== 'undefined'
  const [ready, setReady] = useState(!supportsIntersectionObserver)

  useEffect(() => {
    if (!container.current || !supportsIntersectionObserver) return undefined

    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        setReady(true)
        observer.disconnect()
      }
    }, { rootMargin: '150px' })
    observer.observe(container.current)
    return () => observer.disconnect()
  }, [supportsIntersectionObserver])

  return (
    <div className="room-tour-canvas-shell" ref={container}>
      {ready
        ? <Suspense fallback={<div className="room-scene-loading" role="status">Preparing your room tour…</div>}><RoomTourScene room={room} /></Suspense>
        : <div className="room-scene-loading" role="status">Your room tour will be ready as you reach it.</div>}
    </div>
  )
}
