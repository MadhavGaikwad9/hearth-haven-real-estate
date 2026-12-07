import { lazy, Suspense, useEffect, useRef, useState } from 'react'

const HouseScene = lazy(() => import('./HouseScene'))

function SceneLoading() {
  return <div className="scene-loading" role="status">Interactive model will load as you explore.</div>
}

export default function LazyHouseScene() {
  const containerRef = useRef(null)
  const [shouldLoad, setShouldLoad] = useState(false)

  useEffect(() => {
    if (!containerRef.current || !('IntersectionObserver' in window)) {
      setShouldLoad(true)
      return undefined
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setShouldLoad(true)
        observer.disconnect()
      }
    }, { rootMargin: '100px' })

    observer.observe(containerRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div className="scene-loader" ref={containerRef}>
      {shouldLoad ? <Suspense fallback={<SceneLoading />}><HouseScene /></Suspense> : <SceneLoading />}
    </div>
  )
}
