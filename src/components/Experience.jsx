import { OrbitControls } from '@react-three/drei'
import { Particles } from './Particles'

export const Experience = () => {
    return (
        <>
            <OrbitControls makeDefault />

            <Particles />
        </>
    )
}
