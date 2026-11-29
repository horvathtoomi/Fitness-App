import { useState } from 'react'
import { mockAppData } from '../data/mockData'
import type { Workout } from '../model'
import type { View } from './App'
import Card from './Card'
import SectionTitle from './SectionTitle'
import StateMessage from './StateMessage'
import { volume } from '../utils'

export default function Workouts({ onNavigate }: { onNavigate: (view: View) => void }) {
  const [selectedWorkout, setSelectedWorkout] = useState<string | null>(null)

  return (
    <>
      <SectionTitle eyebrow="Napló" title="Edzésnapló" action={<button className="primary-button" onClick={() => onNavigate('activeWorkout')}>+ Új edzés</button>} />
      {mockAppData.activeWorkout && (
        <Card className="active-card">
          <div><span className="eyebrow">Folyamatban</span><h3>Aktív edzés</h3><p>{mockAppData.activeWorkout.exercises[0]?.exerciseNameSnapshot ?? 'Nincs hozzáadott gyakorlat'}</p></div>
          <button className="primary-button" onClick={() => onNavigate('activeWorkout')}>Folytatás →</button>
        </Card>
      )}
      <Card>
        <SectionTitle title="Előzmények" />
        {mockAppData.workouts.length ? (
          <div className="history-list">
            {mockAppData.workouts.map((workout) => (
              <WorkoutHistoryRow
                expanded={selectedWorkout === workout.id}
                key={workout.id}
                onToggle={() => setSelectedWorkout((current) => current === workout.id ? null : workout.id)}
                workout={workout}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state"><StateMessage kind="empty" title="Még nincs edzéselőzmény" description="Az elvégzett edzéseid itt jelennek meg." /></div>
        )}
      </Card>
    </>
  )
}

function WorkoutHistoryRow({
  workout,
  expanded,
  onToggle,
}: {
  workout: Workout
  expanded: boolean
  onToggle: () => void
}) {
  const setCount = workout.exercises.reduce((count, exercise) => count + exercise.sets.length, 0)
  const detailsId = `details-${workout.id}`

  return (
    <div className="history-entry">
      <div className="history-row">
        <div className="date-box">
          {new Date(workout.startedAt).getDate()}
          <small>{new Intl.DateTimeFormat('hu-HU', { month: 'short' }).format(new Date(workout.startedAt))}</small>
        </div>
        <div className="history-copy">
          <strong>{workout.exercises.map((item) => item.exerciseNameSnapshot).join(' · ')}</strong>
          <small>{setCount} szett · {volume(workout).toLocaleString('hu-HU')} kg</small>
        </div>
        <button aria-controls={detailsId} aria-expanded={expanded} className="text-button" onClick={onToggle}>
          {expanded ? 'Bezárás' : 'Részletek'}
        </button>
      </div>
      {expanded && (
        <div className="history-details" id={detailsId}>
          {workout.exercises.map((exercise) => (
            <div className="history-detail-row" key={exercise.exerciseId}>
              <strong>{exercise.exerciseNameSnapshot}</strong>
              <span>{exercise.sets.map((set) => `${set.weight} kg × ${set.repetitions}`).join(' · ')}</span>
            </div>
          ))}
          {workout.note && <p>{workout.note}</p>}
        </div>
      )}
    </div>
  )
}