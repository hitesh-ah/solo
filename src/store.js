import { create } from 'zustand'

export const useStore = create((set) => ({
    tension: 0,
    expansion: 1,
    color: '#00ffff',
    template: 'sonoluminescence',
    setTension: (tension) => set({ tension }),
    setExpansion: (expansion) => set({ expansion }),
    setColor: (color) => set({ color }),
    setTemplate: (template) => set({ template }),
}))
