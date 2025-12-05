import { useEffect, useRef } from 'react'
import { initHandTracker, predictWebcam } from '../vision/HandTracker'
import { useStore } from '../store'

export const WebcamController = () => {
    const videoRef = useRef(null)
    const requestRef = useRef()
    const setTension = useStore((state) => state.setTension)
    const setExpansion = useStore((state) => state.setExpansion)

    useEffect(() => {
        const startWebcam = async () => {
            const loaded = await initHandTracker()
            if (!loaded) return

            try {
                const stream = await navigator.mediaDevices.getUserMedia({
                    video: {
                        width: 640,
                        height: 480
                    }
                })

                if (videoRef.current) {
                    videoRef.current.srcObject = stream
                    videoRef.current.addEventListener('loadeddata', predict)
                }
            } catch (err) {
                console.error('Error accessing webcam:', err)
            }
        }

        startWebcam()

        return () => {
            if (requestRef.current) cancelAnimationFrame(requestRef.current)
        }
    }, [])

    const predict = () => {
        if (videoRef.current) {
            const results = predictWebcam(videoRef.current)

            if (results && results.landmarks) {
                processLandmarks(results.landmarks)
            }

            requestRef.current = requestAnimationFrame(predict)
        }
    }

    const processLandmarks = (landmarks) => {
        if (landmarks.length === 0) {
            // No hands, decay values
            // setTension(0) // Optional: decay logic
            // setExpansion(1)
            return
        }

        // 1. Tension (Pinch)
        // Calculate average pinch of all detected hands
        // Pinch = distance between thumb tip (4) and index tip (8)
        let totalPinch = 0
        for (const hand of landmarks) {
            const thumb = hand[4]
            const index = hand[8]
            const distance = Math.hypot(thumb.x - index.x, thumb.y - index.y, thumb.z - index.z)

            // Normalize: 0.02 (closed) to 0.15 (open) approx
            // We want Tension = 1 when closed, 0 when open
            const pinch = Math.max(0, Math.min(1, (0.15 - distance) / (0.15 - 0.02)))
            totalPinch += pinch
        }
        const avgTension = totalPinch / landmarks.length
        setTension(avgTension)

        // 2. Expansion (Distance between hands)
        if (landmarks.length === 2) {
            const hand1 = landmarks[0][0] // Wrist
            const hand2 = landmarks[1][0] // Wrist
            const distance = Math.hypot(hand1.x - hand2.x, hand1.y - hand2.y)

            // Normalize: 0.1 (close) to 0.8 (far)
            // Expansion factor: 1 to 5
            const expansion = 1 + (distance * 5)
            setExpansion(expansion)
        } else {
            // If 1 hand, maybe use x position or just default
            // setExpansion(1)
        }
    }

    return (
        <video
            ref={videoRef}
            autoPlay
            playsInline
            style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '160px',
                height: '120px',
                opacity: 0.5,
                pointerEvents: 'none',
                zIndex: 1000,
                transform: 'scaleX(-1)' // Mirror
            }}
        />
    )
}
