import { FilesetResolver, HandLandmarker } from '@mediapipe/tasks-vision'

let handLandmarker = undefined
let runningMode = 'VIDEO'
let lastVideoTime = -1

export const initHandTracker = async () => {
    try {
        const vision = await FilesetResolver.forVisionTasks(
            'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.0/wasm'
        )
        handLandmarker = await HandLandmarker.createFromOptions(vision, {
            baseOptions: {
                modelAssetPath: `https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task`,
                delegate: 'GPU'
            },
            runningMode: runningMode,
            numHands: 2
        })
        console.log('HandLandmarker loaded')
        return true
    } catch (e) {
        console.error('Error loading HandLandmarker:', e)
        return false
    }
}

export const predictWebcam = (video) => {
    if (!handLandmarker || !video) return null

    let startTimeMs = performance.now()
    if (lastVideoTime !== video.currentTime) {
        lastVideoTime = video.currentTime
        const results = handLandmarker.detectForVideo(video, startTimeMs)
        return results
    }
    return null
}
