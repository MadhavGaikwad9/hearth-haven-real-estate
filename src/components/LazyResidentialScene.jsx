import { lazy, Suspense } from 'react'

const ResidentialScene = lazy(() => import('./ResidentialScene'))

export default function LazyResidentialScene(props) {
  return (
    <Suspense fallback={<div className="building-scene-loading" role="status">Composing the residence view…</div>}>
      <ResidentialScene {...props} />
    </Suspense>
  )
}
