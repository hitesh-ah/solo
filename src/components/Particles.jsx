import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { vertexShader, fragmentShader } from '../three/shaders'
import { useStore } from '../store'

export const Particles = ({ count = 5000 }) => {
    const points = useRef()
    const { tension, expansion, color, template } = useStore()

    const uniforms = useMemo(
        () => ({
            uTime: { value: 0 },
            uExpansion: { value: 1 },
            uTension: { value: 0 },
            uSize: { value: 50 },
            uColor: { value: new THREE.Color(color) }
        }),
        []
    )

    const [positions, scales, randomness] = useMemo(() => {
        const positions = new Float32Array(count * 3)
        const scales = new Float32Array(count)
        const randomness = new Float32Array(count * 3)

        for (let i = 0; i < count; i++) {
            const r = Math.random() * 2
            const theta = Math.random() * Math.PI * 2
            const phi = Math.acos(2 * Math.random() - 1)

            const x = r * Math.sin(phi) * Math.cos(theta)
            const y = r * Math.sin(phi) * Math.sin(theta)
            const z = r * Math.cos(phi)

            positions[i * 3] = x
            positions[i * 3 + 1] = y
            positions[i * 3 + 2] = z

            scales[i] = Math.random()

            randomness[i * 3] = (Math.random() - 0.5)
            randomness[i * 3 + 1] = (Math.random() - 0.5)
            randomness[i * 3 + 2] = (Math.random() - 0.5)
        }

        return [positions, scales, randomness]
    }, [count])

    useFrame((state) => {
        const { clock } = state
        points.current.material.uniforms.uTime.value = clock.getElapsedTime()

        let targetExpansion = expansion
        let targetTension = tension

        if (template === 'sonoluminescence') {
            targetExpansion = 0.5 + (1 - tension) * 0.5
        } else if (template === 'early_universe') {
            targetExpansion = expansion * 3.0
        } else if (template === 'galaxy') {
            targetExpansion = 1.0 + Math.sin(clock.getElapsedTime()) * 0.1
        }

        points.current.material.uniforms.uExpansion.value = THREE.MathUtils.lerp(
            points.current.material.uniforms.uExpansion.value,
            targetExpansion,
            0.1
        )

        points.current.material.uniforms.uTension.value = THREE.MathUtils.lerp(
            points.current.material.uniforms.uTension.value,
            targetTension,
            0.1
        )

        points.current.material.uniforms.uColor.value.set(color)
    })

    return (
        <points ref={points}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={positions.length / 3}
                    array={positions}
                    itemSize={3}
                />
                <bufferAttribute
                    attach="attributes-aScale"
                    count={scales.length}
                    array={scales}
                    itemSize={1}
                />
                <bufferAttribute
                    attach="attributes-aRandomness"
                    count={randomness.length / 3}
                    array={randomness}
                    itemSize={3}
                />
            </bufferGeometry>
            <shaderMaterial
                depthWrite={false}
                blending={THREE.AdditiveBlending}
                vertexColors={false}
                vertexShader={vertexShader}
                fragmentShader={fragmentShader}
                uniforms={uniforms}
            />
        </points>
    )
}
