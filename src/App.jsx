import { Canvas } from '@react-three/fiber'
import { Experience } from './components/Experience'
import { Suspense } from 'react'

import { WebcamController } from './components/WebcamController'
import { Interface } from './components/Interface'

function App() {
  return (
    <>
      <WebcamController />
      <Canvas
        camera={{
          position: [0, 0, 5],
          fov: 45,
          near: 0.1,
          far: 100
        }}
        gl={{ antialias: true, alpha: false }}
      >
        <color attach="background" args={['#000000']} />
        <Suspense fallback={null}>
          <Experience />
        </Suspense>
      </Canvas>

      <Interface />
    </>
  )
}

export default App
