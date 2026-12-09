import { useEffect, useState } from 'react'
import { useStore } from '../data/store'
import { playBeep } from '../services/sound'
import Card from './Card'

export default function RestTimer({ endsAt, onChange }: { endsAt: number | null; onChange: (endsAt: number | null) => void }) {
  const { data } = useStore()
  const [, setTick] = useState(0)
  const seconds = endsAt ? Math.max(0, Math.ceil((endsAt - Date.now()) / 1000)) : data.settings.defaultRestSeconds

  useEffect(() => {
    if (!endsAt) return
    const interval = setInterval(() => {
      setTick((tick) => tick + 1)
      if (Date.now() >= endsAt) {
        if (data.settings.soundEnabled) playBeep()
        onChange(null)
      }
    }, 250)
    return () => clearInterval(interval)
  }, [endsAt, data.settings.soundEnabled, onChange])

  return (
    <Card className="workout-overview">
      <div><span className="eyebrow">Pihenőidő</span><strong role="timer">{Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, '0')}</strong></div>
      {endsAt
        ? <button className="secondary-button" onClick={() => onChange(null)}>Leállítás</button>
        : <button className="primary-button" onClick={() => onChange(Date.now() + seconds * 1000)}>Indítás</button>}
    </Card>
  )
}
