import { useState } from 'react'
import { useStore } from '../data/store'
import { formatDate, setCount, volume } from '../utils'
import type { View } from './App'
import Card from './Card'
import SectionTitle from './SectionTitle'
import Icon from './Icon'
import StateMessage from './StateMessage'

export default function Workouts({ onNavigate }: { onNavigate: (view: View) => void }) {
  const { data, setData } = useStore()
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const unit = data.settings.weightUnit

  return (
    <>
      <SectionTitle eyebrow="Napló" title="Edzésnapló" action={<button className="primary-button" onClick={() => onNavigate('activeWorkout')}>{data.activeWorkout ? <>Aktív edzés <Icon name="arrow_forward" /></> : <><Icon name="add" /> Új edzés</>}</button>} />
      <Card>
        <SectionTitle title="Előzmények" />
        {data.workouts.length ? (
          <div className="history-list">
            {data.workouts.map((workout) => (
              <div className="history-entry" key={workout.id}>
                <div className="history-row">
                  <div className="date-box">{new Date(workout.startedAt).getDate()}<small>{formatDate(workout.startedAt, { month: 'short' })}</small></div>
                  <div className="history-copy">
                    <strong>{workout.exercises.map((exercise) => exercise.exerciseNameSnapshot).join(' · ')}</strong>
                    <small>{setCount(workout)} szett · {volume(workout).toLocaleString('hu-HU')} {unit}</small>
                  </div>
                  <button aria-expanded={selectedId === workout.id} className="text-button" onClick={() => setSelectedId(selectedId === workout.id ? null : workout.id)}>
                    {selectedId === workout.id ? 'Bezárás' : 'Részletek'}
                  </button>
                </div>
                {selectedId === workout.id && (
                  <div className="history-details">
                    {workout.exercises.map((exercise, index) => (
                      <div className="history-detail-row" key={index}>
                        <strong>{exercise.exerciseNameSnapshot}</strong>
                        <span>{exercise.sets.map((set) => `${set.weight} ${unit} × ${set.repetitions}`).join(' · ')}</span>
                      </div>
                    ))}
                    {workout.note && <p>{workout.note}</p>}
                    <button className="text-button" onClick={() => setData({ ...data, workouts: data.workouts.filter((item) => item.id !== workout.id) })}>Törlés</button>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state"><StateMessage kind="empty" title="Még nincs edzéselőzmény" description="Az elvégzett edzéseid itt jelennek meg." /></div>
        )}
      </Card>
    </>
  )
}
