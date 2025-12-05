import { useStore } from '../store'

export const Interface = () => {
    const { template, setTemplate, color, setColor } = useStore()

    const templates = [
        { id: 'sonoluminescence', label: 'Sonoluminescence' },
        { id: 'early_universe', label: 'Early Universe' },
        { id: 'galaxy', label: 'Galaxy' }
    ]

    return (
        <div style={{
            position: 'absolute',
            bottom: '40px',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            gap: '20px',
            padding: '20px',
            background: 'rgba(0, 0, 0, 0.5)',
            backdropFilter: 'blur(10px)',
            borderRadius: '20px',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            pointerEvents: 'auto'
        }}>
            <div style={{ display: 'flex', gap: '10px' }}>
                {templates.map((t) => (
                    <button
                        key={t.id}
                        onClick={() => setTemplate(t.id)}
                        style={{
                            padding: '10px 20px',
                            background: template === t.id ? 'rgba(255, 255, 255, 0.2)' : 'transparent',
                            border: '1px solid rgba(255, 255, 255, 0.2)',
                            borderRadius: '10px',
                            color: 'white',
                            cursor: 'pointer',
                            transition: 'all 0.3s'
                        }}
                    >
                        {t.label}
                    </button>
                ))}
            </div>

            <div style={{ width: '1px', background: 'rgba(255, 255, 255, 0.2)' }} />

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ color: 'white', fontSize: '14px' }}>Color</span>
                <input
                    type="color"
                    value={color}
                    onChange={(e) => setColor(e.target.value)}
                    style={{
                        width: '40px',
                        height: '40px',
                        border: 'none',
                        borderRadius: '50%',
                        cursor: 'pointer',
                        background: 'none'
                    }}
                />
            </div>
        </div>
    )
}
